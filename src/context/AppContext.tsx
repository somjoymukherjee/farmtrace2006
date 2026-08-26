import React, { createContext, useContext, useState } from 'react';
import { AgriculturalBatch, CustomerOrder, FarmerProfile, INITIAL_BATCHES, INITIAL_FARMERS, INITIAL_ORDERS } from '../services/demoData';
import { CompactContractBindings, CustodyRecord } from '../midnight/compactBindings';

interface AppContextType {
  batches: AgriculturalBatch[];
  farmers: FarmerProfile[];
  orders: CustomerOrder[];
  custodyEvents: CustodyRecord[];
  activeJudgeStep: number;
  setActiveJudgeStep: (step: number) => void;
  selectedBatchForQR: AgriculturalBatch | null;
  setSelectedBatchForQR: (batch: AgriculturalBatch | null) => void;
  selectedBatchForDiscrepancy: AgriculturalBatch | null;
  setSelectedBatchForDiscrepancy: (batch: AgriculturalBatch | null) => void;
  activeDiscrepancyAlert: boolean;
  
  // Actions
  createBatch: (batchData: Omit<AgriculturalBatch, 'id' | 'batchCode' | 'zkProofHash' | 'qrHash' | 'hasDiscrepancy' | 'verificationState' | 'lifecycleState'>) => Promise<AgriculturalBatch>;
  placeOrder: (batchId: string, quantityKg: number, deliveryOption: 'City Hub Pickup' | 'Home Delivery', address: string) => Promise<CustomerOrder>;
  recordLogisticsCustody: (batchId: string, expectedKg: number, actualKg: number, location: string) => Promise<CustodyRecord>;
  verifyFarmerAndBatch: (batchId: string, verifierNote: string) => Promise<void>;
  fileDispute: (orderId: string, reason: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [batches, setBatches] = useState<AgriculturalBatch[]>(INITIAL_BATCHES);
  const [farmers] = useState<FarmerProfile[]>(INITIAL_FARMERS);
  const [orders, setOrders] = useState<CustomerOrder[]>(INITIAL_ORDERS);
  const [custodyEvents, setCustodyEvents] = useState<CustodyRecord[]>([]);
  const [activeJudgeStep, setActiveJudgeStep] = useState<number>(1);
  const [selectedBatchForQR, setSelectedBatchForQR] = useState<AgriculturalBatch | null>(null);
  const [selectedBatchForDiscrepancy, setSelectedBatchForDiscrepancy] = useState<AgriculturalBatch | null>(null);
  
  const bindings = CompactContractBindings.getInstance();

  const activeDiscrepancyAlert = batches.some(b => b.hasDiscrepancy);

  const createBatch = async (
    batchData: Omit<AgriculturalBatch, 'id' | 'batchCode' | 'zkProofHash' | 'qrHash' | 'hasDiscrepancy' | 'verificationState' | 'lifecycleState'>
  ): Promise<AgriculturalBatch> => {
    const nextNum = batches.length + 125;
    const batchCode = `FT-2026-00${nextNum}`;
    const id = `BATCH-${nextNum}`;

    const ledgerRecord = await bindings.createBatchOnLedger(
      batchCode,
      '0x9921a8f_farmer_commitment',
      batchData.productName,
      batchData.category,
      batchData.totalQuantityKg,
      batchData.harvestDate,
      batchData.originRegion
    );

    const newBatch: AgriculturalBatch = {
      ...batchData,
      id,
      batchCode,
      verificationState: 'Registered',
      lifecycleState: 'REGISTERED',
      zkProofHash: ledgerRecord.zkProof.proofHash,
      qrHash: ledgerRecord.qrHash,
      hasDiscrepancy: false
    };

    setBatches(prev => [newBatch, ...prev]);
    return newBatch;
  };

  const placeOrder = async (
    batchId: string,
    quantityKg: number,
    deliveryOption: 'City Hub Pickup' | 'Home Delivery',
    address: string
  ): Promise<CustomerOrder> => {
    const batch = batches.find(b => b.id === batchId);
    if (!batch) throw new Error('Batch not found');
    if (batch.availableQuantityKg < quantityKg) throw new Error('Insufficient available quantity');

    const totalPaidINR = batch.customerPricePerKg * quantityKg;
    const farmerEarningsINR = Math.round(totalPaidINR * 0.85);
    const logisticsFeeINR = Math.round(totalPaidINR * 0.10);
    const protocolFeeINR = totalPaidINR - farmerEarningsINR - logisticsFeeINR;

    const orderId = `ORD-${Date.now().toString().slice(-4)}`;
    const newOrder: CustomerOrder = {
      id: orderId,
      orderCode: `FT-ORD-${orderId}`,
      batchId,
      productName: batch.productName,
      farmerName: batch.farmerName,
      quantityKg,
      unitPriceINR: batch.customerPricePerKg,
      totalPaidINR,
      farmerEarningsINR,
      logisticsFeeINR,
      protocolFeeINR,
      deliveryOption,
      deliveryAddress: address,
      orderDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'ORDERED',
      trackingTimeline: [
        { stage: 'Order Confirmed & Escrow Locked', timestamp: 'Just now', completed: true, location: 'Midnight Escrow' },
        { stage: 'Harvest & Collection Hub Dispatch', timestamp: 'Pending', completed: false, location: batch.originRegion },
        { stage: 'City Distribution Hub Arrival', timestamp: 'Pending', completed: false, location: batch.targetCity },
        { stage: 'Out for Local Delivery', timestamp: 'Pending', completed: false, location: 'Destination City' },
        { stage: 'Customer Delivered & Provenance Verified', timestamp: 'Pending', completed: false, location: address }
      ]
    };

    // Update batch available inventory
    setBatches(prev =>
      prev.map(b => (b.id === batchId ? { ...b, availableQuantityKg: b.availableQuantityKg - quantityKg, lifecycleState: 'ORDERED' } : b))
    );

    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const recordLogisticsCustody = async (
    batchId: string,
    expectedKg: number,
    actualKg: number,
    location: string
  ): Promise<CustodyRecord> => {
    const custodyRecord = await bindings.recordCustodyTransfer(
      batchId,
      'City Hub',
      expectedKg,
      actualKg,
      location
    );

    setCustodyEvents(prev => [custodyRecord, ...prev]);

    if (custodyRecord.hasDiscrepancy) {
      setBatches(prev =>
        prev.map(b =>
          b.id === batchId || b.batchCode === batchId
            ? {
                ...b,
                hasDiscrepancy: true,
                discrepancyDetails: { expectedKg, receivedKg: actualKg, location }
              }
            : b
        )
      );
    }

    return custodyRecord;
  };

  const verifyFarmerAndBatch = async (batchId: string, _verifierNote: string): Promise<void> => {
    setBatches(prev =>
      prev.map(b =>
        b.id === batchId || b.batchCode === batchId
          ? {
              ...b,
              verificationState: 'Supply Chain Verified',
              lifecycleState: 'VERIFIED'
            }
          : b
      )
    );
  };

  const fileDispute = async (orderId: string, _reason: string): Promise<void> => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status: 'DISPUTED' } : o))
    );
  };

  return (
    <AppContext.Provider
      value={{
        batches,
        farmers,
        orders,
        custodyEvents,
        activeJudgeStep,
        setActiveJudgeStep,
        selectedBatchForQR,
        setSelectedBatchForQR,
        selectedBatchForDiscrepancy,
        setSelectedBatchForDiscrepancy,
        activeDiscrepancyAlert,
        createBatch,
        placeOrder,
        recordLogisticsCustody,
        verifyFarmerAndBatch,
        fileDispute
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
