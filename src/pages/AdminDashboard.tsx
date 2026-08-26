import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PREVIEW_CONTRACT_ADDRESSES, PREVIEW_SHIELDED_WALLETS } from '../midnight/previewContractAddresses';
import { Settings, ShieldAlert, BarChart3, Users, DollarSign, CheckCircle2, AlertTriangle, RefreshCw, Key } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { batches, orders } = useApp();

  const [farmerBps, setFarmerBps] = useState<number>(8500); // 85%
  const [logisticsBps, setLogisticsBps] = useState<number>(1000); // 10%
  const [protocolBps, setProtocolBps] = useState<number>(500); // 5%
  const [savedSettings, setSavedSettings] = useState<boolean>(false);

  const totalVolumeKg = batches.reduce((acc, b) => acc + b.totalQuantityKg, 0);
  const totalVolumeINR = orders.reduce((acc, o) => acc + o.totalPaidINR, 0);
  const totalDiscrepancies = batches.filter(b => b.hasDiscrepancy).length;

  const handleSaveFeeSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (farmerBps + logisticsBps + protocolBps !== 10000) {
      alert('Total basis points must sum to exactly 10,000 (100%)');
      return;
    }
    setSavedSettings(true);
    setTimeout(() => setSavedSettings(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/40 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            FarmTrace Platform Administration
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-mono">
              MIDNIGHT CORE CONTROL
            </span>
          </h1>
          <p className="text-sm text-slate-300">
            Monitor ecosystem metrics, configure transparent fee allocations, and inspect preview contract address commitments.
          </p>
        </div>
      </div>

      {/* Global Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Produce Volume</span>
          <p className="text-2xl font-extrabold text-white font-mono mt-1">{totalVolumeKg} kg</p>
          <span className="text-[10px] text-emerald-400">Across 4 Verified Regions</span>
        </div>

        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Escrow Throughput</span>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">₹{totalVolumeINR.toLocaleString()}</p>
          <span className="text-[10px] text-slate-400">100% Midnight Shielded</span>
        </div>

        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Integrity Alerts / Discrepancies</span>
          <p className="text-2xl font-extrabold text-red-400 font-mono mt-1">{totalDiscrepancies}</p>
          <span className="text-[10px] text-red-300 font-semibold">Flagged for Audit</span>
        </div>

        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Active Network Node</span>
          <p className="text-sm font-bold text-sky-400 mt-1 font-mono">Midnight Preprod Testnet</p>
          <span className="text-[10px] text-slate-400">Mainnet Preparation Ready</span>
        </div>
      </div>

      {/* PREVIEW & PREPROD CONTRACT ADDRESS REGISTRY DISPLAY */}
      <div className="bg-farm-card border border-emerald-500/40 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Key className="w-5 h-5 text-emerald-400" />
            Midnight Preprod Preview Contract Addresses & Shielded Wallets
          </h3>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
            NETWORK: PREPROD
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-900/90 p-4 rounded-2xl border border-emerald-900/60 space-y-2">
            <span className="text-slate-400 block text-[10px] uppercase font-bold text-emerald-400">COMPACT CONTRACT ADDRESS COMMITMENTS</span>
            <div className="space-y-1.5 text-slate-200">
              <p><span className="text-slate-400">FarmerRegistry:</span> <span className="text-emerald-300">{PREVIEW_CONTRACT_ADDRESSES.farmerRegistry}</span></p>
              <p><span className="text-slate-400">BatchRegistry:</span> <span className="text-emerald-300">{PREVIEW_CONTRACT_ADDRESSES.batchRegistry}</span></p>
              <p><span className="text-slate-400">Marketplace:</span> <span className="text-emerald-300">{PREVIEW_CONTRACT_ADDRESSES.marketplace}</span></p>
              <p><span className="text-slate-400">SupplyChain:</span> <span className="text-emerald-300">{PREVIEW_CONTRACT_ADDRESSES.supplyChain}</span></p>
              <p><span className="text-slate-400">VerificationRegistry:</span> <span className="text-emerald-300">{PREVIEW_CONTRACT_ADDRESSES.verificationRegistry}</span></p>
              <p><span className="text-slate-400">Dispute:</span> <span className="text-emerald-300">{PREVIEW_CONTRACT_ADDRESSES.dispute}</span></p>
            </div>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-2xl border border-emerald-900/60 space-y-2">
            <span className="text-slate-400 block text-[10px] uppercase font-bold text-amber-400">LACE WALLET PREPROD SHIELDED ADDRESSES</span>
            <div className="space-y-1.5 text-slate-200">
              <p><span className="text-slate-400">Farmer Wallet:</span> <span className="text-amber-300">{PREVIEW_SHIELDED_WALLETS.farmer}</span></p>
              <p><span className="text-slate-400">Customer Wallet:</span> <span className="text-amber-300">{PREVIEW_SHIELDED_WALLETS.customer}</span></p>
              <p><span className="text-slate-400">Logistics Wallet:</span> <span className="text-amber-300">{PREVIEW_SHIELDED_WALLETS.logistics}</span></p>
              <p><span className="text-slate-400">Verifier Wallet:</span> <span className="text-amber-300">{PREVIEW_SHIELDED_WALLETS.verifier}</span></p>
              <p><span className="text-slate-400">Admin Wallet:</span> <span className="text-amber-300">{PREVIEW_SHIELDED_WALLETS.admin}</span></p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Fee Breakdown Configurator */}
        <div className="lg:col-span-6 bg-farm-card border border-emerald-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-emerald-900/60 pb-3">
            <Settings className="w-5 h-5 text-emerald-400" />
            Transparent Pricing Fee Configurator
          </h3>

          <form onSubmit={handleSaveFeeSettings} className="space-y-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Farmer Share (Basis Points):</label>
              <input
                type="number"
                value={farmerBps}
                onChange={(e) => setFarmerBps(Number(e.target.value))}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
              <span className="text-[10px] text-emerald-400 font-mono">{(farmerBps / 100).toFixed(1)}% to Farmer</span>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Logistics & Hub Share (Basis Points):</label>
              <input
                type="number"
                value={logisticsBps}
                onChange={(e) => setLogisticsBps(Number(e.target.value))}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
              <span className="text-[10px] text-amber-400 font-mono">{(logisticsBps / 100).toFixed(1)}% to Logistics</span>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">FarmTrace Protocol Fee (Basis Points):</label>
              <input
                type="number"
                value={protocolBps}
                onChange={(e) => setProtocolBps(Number(e.target.value))}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
              <span className="text-[10px] text-sky-400 font-mono">{(protocolBps / 100).toFixed(1)}% to Protocol</span>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-2.5 rounded-xl text-center transition shadow-lg shadow-emerald-500/20"
            >
              Update Fee Parameters on Contract State
            </button>
          </form>

          {savedSettings && (
            <div className="bg-emerald-950/80 border border-emerald-500/50 p-3 rounded-xl text-xs font-mono text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Fee allocation parameters saved successfully!
            </div>
          )}
        </div>

        {/* Discrepancy & Dispute Resolution Monitor */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-farm-card border border-emerald-900/60 p-6 rounded-2xl shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-400" />
              Live Supply-Chain Discrepancy Monitor
            </h3>

            <div className="space-y-3 text-xs">
              {batches.filter(b => b.hasDiscrepancy).map(b => (
                <div key={b.id} className="bg-red-950/60 border border-red-500/40 p-4 rounded-xl space-y-2">
                  <div className="flex items-center justify-between font-mono font-bold text-red-200">
                    <span>{b.batchCode} — {b.productName}</span>
                    <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full text-[10px]">
                      DISCREPANCY FLAGGED
                    </span>
                  </div>
                  <p className="text-slate-300">
                    Location: {b.discrepancyDetails?.location}
                  </p>
                  <p className="text-slate-300 font-mono">
                    Expected: {b.discrepancyDetails?.expectedKg} kg | Received: {b.discrepancyDetails?.receivedKg} kg (Difference: -{b.discrepancyDetails!.expectedKg - b.discrepancyDetails!.receivedKg} kg)
                  </p>
                  <div className="pt-2 flex items-center gap-2">
                    <button
                      onClick={() => alert(`Dispute resolved for ${b.batchCode}: Refund issued for 30 kg difference.`)}
                      className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-3 py-1 rounded-lg text-[11px] transition"
                    >
                      Authorize Escrow Refund Payout
                    </button>
                  </div>
                </div>
              ))}

              {batches.filter(b => b.hasDiscrepancy).length === 0 && (
                <p className="text-slate-400 text-center py-4">Zero active discrepancies logged.</p>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
