import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AIDemandEngine } from '../services/aiEngine';
import { Sprout, Plus, QrCode, TrendingUp, AlertTriangle, ShieldCheck, DollarSign, Sparkles, CheckCircle2 } from 'lucide-react';

export const FarmerDashboard: React.FC = () => {
  const { batches, farmers, createBatch, setSelectedBatchForQR } = useApp();
  const farmer = farmers[0]; // Rajesh Kumar

  const [isCreatingBatch, setIsCreatingBatch] = useState<boolean>(false);
  const [productName, setProductName] = useState<string>('Organic Cherry Tomatoes');
  const [category, setCategory] = useState<'Vegetables' | 'Fruits' | 'Grains' | 'Spices'>('Vegetables');
  const [quantityKg, setQuantityKg] = useState<number>(450);
  const [pricePerKg, setPricePerKg] = useState<number>(42);
  const [originRegion, setOriginRegion] = useState<string>('Nadia, West Bengal');
  const [harvestDate, setHarvestDate] = useState<string>(new Date().toISOString().slice(0, 10));

  const myBatches = batches.filter(b => b.farmerId === farmer.id || b.farmerName === farmer.name);

  // AI Demand analysis for selected top batch
  const topBatch = myBatches[0] || batches[0];
  const aiRecommendation = AIDemandEngine.analyzeBatchDemand(
    topBatch.productName,
    topBatch.category,
    topBatch.availableQuantityKg,
    topBatch.harvestDate,
    topBatch.customerPricePerKg,
    topBatch.targetCity
  );

  const handleCreateBatchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createBatch({
        farmerId: farmer.id,
        farmerName: farmer.name,
        productName,
        category,
        totalQuantityKg: quantityKg,
        availableQuantityKg: quantityKg,
        customerPricePerKg: pricePerKg,
        originRegion,
        targetCity: 'Kolkata Metro',
        harvestDate,
        freshnessStatus: 'Ultra Fresh',
        imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80'
      });
      setIsCreatingBatch(false);
    } catch (err: any) {
      alert(`Error creating batch: ${err.message}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/40 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            Farmer Production Hub
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-mono">
              MIDNIGHT SHIELDED
            </span>
          </h1>
          <p className="text-sm text-slate-300">
            Welcome back, <strong className="text-emerald-400">{farmer.name}</strong> • {farmer.location}
          </p>
        </div>

        <button
          onClick={() => setIsCreatingBatch(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-400 text-black font-extrabold px-5 py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-500/20 hover:scale-105 transition transform"
        >
          <Plus className="w-4 h-4" />
          Create New Batch (FT-2026)
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Volume Sold</span>
          <p className="text-2xl font-extrabold text-white font-mono mt-1">{farmer.totalVolumeSoldKg} kg</p>
          <span className="text-[10px] text-emerald-400">✓ Verified 100% On-Chain</span>
        </div>

        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Gross Sales Realization</span>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">₹{farmer.grossEarningsINR.toLocaleString()}</p>
          <span className="text-[10px] text-slate-400">85% Direct Escrow Payouts</span>
        </div>

        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Reputation & Trust Score</span>
          <p className="text-2xl font-extrabold text-amber-400 font-mono mt-1">{farmer.reputationScore}/100</p>
          <span className="text-[10px] text-amber-300 font-semibold">Tier 1 Certified Producer</span>
        </div>

        <div className="bg-farm-card border border-emerald-900/60 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Privacy Verification</span>
          <p className="text-sm font-bold text-emerald-300 mt-1 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            {farmer.verificationStatus}
          </p>
          <span className="text-[10px] text-slate-400">ZK Identity Proof Active</span>
        </div>
      </div>

      {/* AI DEMAND ENGINE & SPOILAGE RISK CARD */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-farm-card to-slate-950 border border-emerald-500/40 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3">
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 font-bold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            AI DEMAND & SPOILAGE RISK RECOMMENDATION ENGINE
          </span>
          <span className="text-[10px] text-slate-400 font-mono">Confidence: {aiRecommendation.confidenceScore}%</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900/40">
            <span className="text-slate-400 block text-[10px]">MARKET DEMAND VS SUPPLY</span>
            <p className="font-bold text-white text-sm mt-1">{aiRecommendation.balanceStatus} STATUS</p>
            <p className="text-slate-300 text-[11px] mt-0.5">
              Expected: {aiRecommendation.expectedDemandKg} kg | Listed: {aiRecommendation.currentListedSupplyKg} kg
            </p>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900/40">
            <span className="text-slate-400 block text-[10px]">PERISHABILITY / SPOILAGE RISK</span>
            <p className={`font-bold text-sm mt-1 flex items-center gap-1 ${
              aiRecommendation.spoilageRisk === 'HIGH' ? 'text-red-400' : 'text-emerald-400'
            }`}>
              {aiRecommendation.spoilageRisk === 'HIGH' && <AlertTriangle className="w-4 h-4" />}
              {aiRecommendation.spoilageRisk} RISK
            </p>
            <p className="text-slate-300 text-[11px] mt-0.5">
              Freshness Window: {aiRecommendation.freshnessWindowDaysRemaining} days remaining
            </p>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900/40">
            <span className="text-slate-400 block text-[10px]">RECOMMENDED PRICE</span>
            <p className="font-bold text-emerald-300 text-sm mt-1">₹{aiRecommendation.recommendedPricePerKg}/kg</p>
            <p className="text-slate-300 text-[11px] mt-0.5">Optimized for maximum market realization</p>
          </div>
        </div>

        <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/30 text-xs text-slate-200 flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-emerald-300">AI Recommendation:</strong> {aiRecommendation.recommendedAction}
          </p>
        </div>
      </div>

      {/* Active Batches Table */}
      <div className="bg-farm-card border border-emerald-900/60 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-emerald-900/60 flex items-center justify-between">
          <h3 className="font-bold text-white text-base">Active Agricultural Batches</h3>
          <span className="text-xs text-slate-400">{myBatches.length} registered batches</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] font-mono border-b border-emerald-900/40">
              <tr>
                <th className="p-3.5">Batch Code</th>
                <th className="p-3.5">Crop Name</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Quantity</th>
                <th className="p-3.5">Harvest Date</th>
                <th className="p-3.5">Verification</th>
                <th className="p-3.5">Lifecycle State</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/40">
              {myBatches.map(batch => (
                <tr key={batch.id} className="hover:bg-emerald-500/5 transition">
                  <td className="p-3.5 font-mono font-bold text-emerald-400">{batch.batchCode}</td>
                  <td className="p-3.5 font-bold text-white">{batch.productName}</td>
                  <td className="p-3.5">{batch.category}</td>
                  <td className="p-3.5 font-mono">{batch.availableQuantityKg} / {batch.totalQuantityKg} kg</td>
                  <td className="p-3.5">{batch.harvestDate}</td>
                  <td className="p-3.5">
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full text-[10px]">
                      {batch.verificationState}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      batch.hasDiscrepancy ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-sky-500/20 text-sky-300'
                    }`}>
                      {batch.lifecycleState} {batch.hasDiscrepancy && '⚠ Alert'}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => setSelectedBatchForQR(batch)}
                      className="inline-flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-emerald-900/60 px-2.5 py-1 rounded-lg transition"
                    >
                      <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                      QR Code
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Batch Creation Wizard Modal */}
      {isCreatingBatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-farm-card border border-emerald-500/40 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-emerald-900/60 pb-3">
              <Sprout className="w-5 h-5 text-emerald-400" />
              Create Agricultural Batch on Midnight Ledger
            </h3>

            <form onSubmit={handleCreateBatchSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Product / Crop Name:</label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Category:</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Grains">Grains</option>
                    <option value="Spices">Spices</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Quantity (kg):</label>
                  <input
                    type="number"
                    required
                    min="10"
                    value={quantityKg}
                    onChange={(e) => setQuantityKg(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Target Price (₹/kg):</label>
                  <input
                    type="number"
                    required
                    value={pricePerKg}
                    onChange={(e) => setPricePerKg(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Harvest Date:</label>
                  <input
                    type="date"
                    required
                    value={harvestDate}
                    onChange={(e) => setHarvestDate(e.target.value)}
                    className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Origin Farm Region:</label>
                <input
                  type="text"
                  required
                  value={originRegion}
                  onChange={(e) => setOriginRegion(e.target.value)}
                  className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/30 text-[11px] text-slate-300">
                🛡️ <strong>Midnight Compact Proof:</strong> Generating ZK provenance commitment hash upon batch registration.
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatingBatch(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2 rounded-xl text-center transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-2 rounded-xl text-center transition shadow-lg shadow-emerald-500/20"
                >
                  Register Batch on Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
