import React from 'react';
import { useApp } from '../context/AppContext';
import { CanvasContainer } from '../components/3d/CanvasContainer';
import { SupplyChain3DMapScene } from '../components/3d/SupplyChain3DMap';
import { ShoppingBag, Truck, CheckCircle2, ShieldAlert, QrCode, ArrowRight, DollarSign } from 'lucide-react';

interface CustomerDashboardProps {
  setCurrentTab: (tab: string) => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ setCurrentTab }) => {
  const { orders, batches, fileDispute, setSelectedBatchForQR } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/40 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            My Orders & Provenance Tracking
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-mono">
              CUSTOMER PORTAL
            </span>
          </h1>
          <p className="text-sm text-slate-300">
            Track your farm-to-city deliveries and verify tamper-evident Midnight provenance.
          </p>
        </div>

        <button
          onClick={() => setCurrentTab('marketplace')}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold px-5 py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-500/20 transition"
        >
          Browse Marketplace
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* ACTIVE 3D SUPPLY-CHAIN TRACKING VISUALIZER */}
      <div className="bg-farm-card border border-emerald-500/30 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3">
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-2 font-bold">
            <Truck className="w-4 h-4 text-emerald-400" />
            LIVE 3D SUPPLY-CHAIN CUSTODY MAP
          </span>
          <span className="text-xs text-slate-400 font-mono">Order Code: {orders[0]?.orderCode || 'FT-ORD-9001'}</span>
        </div>

        <CanvasContainer className="w-full h-[260px]">
          <SupplyChain3DMapScene hasDiscrepancy={batches.some(b => b.hasDiscrepancy)} activeStageIndex={2} />
        </CanvasContainer>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-lg">My Active Orders</h3>

        {orders.length === 0 ? (
          <div className="bg-farm-card p-8 rounded-2xl text-center border border-emerald-900/40 space-y-3">
            <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
            <p className="text-sm text-slate-400">You have no active orders yet.</p>
            <button
              onClick={() => setCurrentTab('marketplace')}
              className="bg-emerald-500 text-black font-bold px-4 py-2 rounded-xl text-xs"
            >
              Order Produce Now
            </button>
          </div>
        ) : (
          orders.map(order => {
            const relatedBatch = batches.find(b => b.id === order.batchId || b.batchCode === order.batchId) || batches[0];

            return (
              <div
                key={order.id}
                className="bg-farm-card border border-emerald-900/60 rounded-2xl p-5 shadow-xl space-y-4"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-emerald-900/60 pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-emerald-400">{order.orderCode}</span>
                    <h4 className="text-base font-bold text-white">{order.productName} ({order.quantityKg} kg)</h4>
                    <p className="text-xs text-slate-400">Producer: {order.farmerName} • Placed on {order.orderDate}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      order.status === 'DISPUTED'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}>
                      Status: {order.status}
                    </span>
                  </div>
                </div>

                {/* Timeline Progress */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Tamper-Evident Delivery Stages</span>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                    {order.trackingTimeline.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
                          item.completed
                            ? 'bg-emerald-950/60 border-emerald-500/40 text-slate-200'
                            : 'bg-slate-900/60 border-slate-800 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span>Stage {idx + 1}</span>
                          {item.completed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        </div>
                        <p className="leading-tight text-[10px]">{item.stage}</p>
                        <p className="text-[9px] font-mono text-slate-400">{item.location}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Escrow Breakdown */}
                <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900/40 flex flex-wrap items-center justify-between text-xs font-mono">
                  <div>
                    <span className="text-slate-400 block text-[10px]">TOTAL ESCROW LOCKED</span>
                    <span className="font-bold text-emerald-400 text-sm">₹{order.totalPaidINR}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 block text-[10px]">FARMER PAYOUT (85%)</span>
                    <span className="font-bold text-slate-200">₹{order.farmerEarningsINR}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 block text-[10px]">LOGISTICS (10%)</span>
                    <span className="font-bold text-amber-400">₹{order.logisticsFeeINR}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 block text-[10px]">MIDNIGHT FEE (5%)</span>
                    <span className="font-bold text-sky-400">₹{order.protocolFeeINR}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => setSelectedBatchForQR(relatedBatch)}
                    className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-emerald-900/60 px-3 py-1.5 rounded-xl text-xs font-semibold transition"
                  >
                    <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                    Scan Batch QR
                  </button>

                  <button
                    onClick={() => fileDispute(order.id, 'Quantity/Quality discrepancy claim')}
                    className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 px-3 py-1.5 rounded-xl text-xs font-semibold transition"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Raise Dispute
                  </button>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
