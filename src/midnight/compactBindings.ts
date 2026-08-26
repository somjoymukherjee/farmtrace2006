// TypeScript Contract Runtime Bindings for FarmTrace Compact Contracts
import { ZKProver, ZKProofResult } from './zkProver';

export interface BatchContractRecord {
  batchId: string;
  farmerCommitment: string;
  productName: string;
  category: string;
  quantityKg: number;
  harvestDate: string;
  originRegion: string;
  state: 'REGISTERED' | 'VERIFIED' | 'LISTED' | 'ORDERED' | 'COLLECTED' | 'IN_TRANSIT' | 'CITY_HUB' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'COMPLETED';
  zkProof: ZKProofResult;
  qrHash: string;
}

export interface CustodyRecord {
  custodyId: string;
  batchId: string;
  handlerRole: 'Farmer' | 'Collection Hub' | 'City Hub' | 'Customer';
  expectedQtyKg: number;
  actualReceivedQtyKg: number;
  hasDiscrepancy: boolean;
  timestamp: string;
  location: string;
}

export class CompactContractBindings {
  private static instance: CompactContractBindings;

  private batches: Map<string, BatchContractRecord> = new Map();
  private custodyEvents: CustodyRecord[] = [];

  private constructor() {}

  public static getInstance(): CompactContractBindings {
    if (!CompactContractBindings.instance) {
      CompactContractBindings.instance = new CompactContractBindings();
    }
    return CompactContractBindings.instance;
  }

  /**
   * Executes Compact Circuit: FarmerRegistry.registerFarmerIdentity
   */
  public async registerFarmerIdentityOnLedger(farmerName: string, nationalIdSecret: string): Promise<string> {
    const proof = await ZKProver.generateFarmerIdentityProof(farmerName, nationalIdSecret);
    return proof.commitment;
  }

  /**
   * Executes Compact Circuit: BatchRegistry.createBatch
   */
  public async createBatchOnLedger(
    batchId: string,
    farmerCommitment: string,
    productName: string,
    category: string,
    quantityKg: number,
    harvestDate: string,
    originRegion: string
  ): Promise<BatchContractRecord> {
    const zkProof = await ZKProver.generateCertificateZKProof(
      `Batch Provenance - ${productName}`,
      batchId,
      'FarmTrace Local Verifier'
    );
    const qrHash = await ZKProver.generateCommitment(`${batchId}:${quantityKg}:${harvestDate}`);

    const record: BatchContractRecord = {
      batchId,
      farmerCommitment,
      productName,
      category,
      quantityKg,
      harvestDate,
      originRegion,
      state: 'REGISTERED',
      zkProof,
      qrHash
    };

    this.batches.set(batchId, record);
    return record;
  }

  /**
   * Executes Compact Circuit: BatchRegistry.transitionBatchState
   */
  public async transitionBatchState(
    batchId: string,
    newState: BatchContractRecord['state']
  ): Promise<BatchContractRecord> {
    const record = this.batches.get(batchId);
    if (!record) {
      throw new Error(`Batch ${batchId} not found on Midnight ledger state`);
    }
    record.state = newState;
    this.batches.set(batchId, record);
    return record;
  }

  /**
   * Executes Compact Circuit: SupplyChain.recordCustodyTransfer
   */
  public async recordCustodyTransfer(
    batchId: string,
    handlerRole: CustodyRecord['handlerRole'],
    expectedQtyKg: number,
    actualReceivedQtyKg: number,
    location: string
  ): Promise<CustodyRecord> {
    const hasDiscrepancy = expectedQtyKg !== actualReceivedQtyKg;
    const custodyId = `CUST-${Date.now().toString().slice(-6)}`;

    const event: CustodyRecord = {
      custodyId,
      batchId,
      handlerRole,
      expectedQtyKg,
      actualReceivedQtyKg,
      hasDiscrepancy,
      timestamp: new Date().toISOString(),
      location
    };

    this.custodyEvents.push(event);

    if (hasDiscrepancy) {
      console.warn(`[MIDNIGHT SUPPLY-CHAIN ALERT] Weight discrepancy logged for ${batchId}: expected ${expectedQtyKg}kg, received ${actualReceivedQtyKg}kg`);
    }

    return event;
  }

  public getCustodyEvents(batchId?: string): CustodyRecord[] {
    if (batchId) {
      return this.custodyEvents.filter(e => e.batchId === batchId);
    }
    return this.custodyEvents;
  }
}
