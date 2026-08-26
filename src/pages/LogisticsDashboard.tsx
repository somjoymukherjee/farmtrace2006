import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Truck, Scale, AlertTriangle, CheckCircle2, MapPin, ArrowRight } from 'lucide-react';

export const LogisticsDashboard: React.FC = () => {
  const { batches, recordLogisticsCustody } = useApp();

  const [selectedBatchId, setSelectedBatchId] = useState<string>('BATCH-101');
  const [expectedKg, setExpectedKg] = useState<number>(500);
  const [actualKg, setActualKg] = useState<number>(470); // Triggers 30 kg discrepancy simulation!
  const [location, setLocation] = useState<string>('Kolkata City Distribution Hub');
  const [lastLoggedMessage, setLastLoggedMessage] = useState<string>('');

  const handleRecordCustody = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const record = await recordLogisticsCustody(selectedBatchId, expectedKg, actualKg, location);
      if (record.hasDiscrepancy) {
        setLastLoggedMessage(`⚠ DISCREPANCY LOGGED! Expected ${expectedKg} kg, received ${actualKg} kg (${expectedKg - actualKg} kg difference). Flagged on Midnight ledger.`);
      } else {
        setLastLoggedMessage(`✓ Custody transfer recorded successfully with zero weight discrepancy.`);
      }
    } catch (err: any) {
      alert(`Error logging custody: ${err.message}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/40 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            City Logistics & Hub Aggregation
            <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-mono">
              CUSTODY VERIFICATION
            </span>
          </h1>
          <p className="text-sm text-slate-300">
            Log physical cargo receipt, verify dispatch weights, and flag tamper-evident quantity discrepancies on Midnight.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weight Verification Form */}
        <div className="lg:col-span-6 bg-farm-card border border-emerald-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-emerald-900/60 pb-3">
            <Scale className="w-5 h-5 text-amber-400" />
            Record Cargo Custody & Weighing Receipt
          </h3>

          <form onSubmit={handleRecordCustody} className="space-y-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Select Incoming Batch:</label>
              <select
                value={selectedBatchId}
                onChange={(e) => {
                  setSelectedBatchId(e.target.value);
                  const b = batches.find(x => x.id === e.target.value);
                  if (b) setExpectedKg(b.totalQuantityKg);
                }}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
              >
                {batches.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.batchCode} — {b.productName} ({b.totalQuantityKg} kg expected)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">Expected Dispatch (kg):</label>
                <input
                  type="number"
                  value={expectedKg}
                  onChange={(e) => setExpectedKg(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Actual Received Weight (kg):</label>
                <input
                  type="number"
                  value={actualKg}
                  onChange={(e) => setActualKg(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Hub Location:</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-900 border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Live Discrepancy Preview Notice */}
            {expectedKg !== actualKg && (
              <div className="bg-red-950/60 border border-red-500/40 p-3 rounded-xl text-red-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-red-200">Discrepancy Trigger Warning:</strong> Differing weights will record an automatic <span className="underline font-bold">-{expectedKg - actualKg} kg integrity alert</span> on the Midnight ledger.
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold py-2.5 rounded-xl text-center transition shadow-lg shadow-amber-500/20"
            >
              Sign & Commit Custody Transfer
            </button>
          </form>

          {lastLoggedMessage && (
            <div className={`p-3 rounded-xl border text-xs font-mono ${
              lastLoggedMessage.includes('DISCREPANCY')
                ? 'bg-red-950/80 border-red-500/50 text-red-200'
                : 'bg-emerald-950/80 border-emerald-500/50 text-emerald-200'
            }`}>
              {lastLoggedMessage}
            </div>
          )}
        </div>

        {/* Aggregation Logistics Flow */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-farm-card border border-emerald-900/60 p-6 rounded-2xl shadow-xl space-y-3">
            <h3 className="font-bold text-white text-base">City Logistics Aggregation Model</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              FarmTrace aggregates smallholder farmer dispatches at regional collection centers before grouping orders for city distribution hubs.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="bg-slate-900 p-3 rounded-xl border border-emerald-900/40 flex items-center justify-between">
                <span>🌾 20 Regional Farmers</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
                <span>📦 Collection Hub</span>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-emerald-900/40 flex items-center justify-between">
                <span>📦 Collection Hub</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
                <span>🏢 City Distribution Hub</span>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-emerald-900/40 flex items-center justify-between">
                <span>🏢 City Hub Grouped Cargo</span>
                <ArrowRight className="w-4 h-4 text-sky-400" />
                <span>🏙️ Last-Mile Customer Delivery</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
