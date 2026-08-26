import React from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, ChevronRight, ShieldAlert } from 'lucide-react';

interface DiscrepancyAlertBannerProps {
  onInvestigate: () => void;
}

export const DiscrepancyAlertBanner: React.FC<DiscrepancyAlertBannerProps> = ({ onInvestigate }) => {
  const { batches } = useApp();
  const discrepancyBatch = batches.find(b => b.hasDiscrepancy);

  if (!discrepancyBatch || !discrepancyBatch.discrepancyDetails) return null;

  const { expectedKg, receivedKg, location } = discrepancyBatch.discrepancyDetails;
  const diffKg = expectedKg - receivedKg;

  return (
    <div className="bg-gradient-to-r from-red-950/90 via-amber-950/90 to-red-950/90 border-b border-red-500/50 text-red-200 px-4 py-2.5 shadow-lg relative z-30">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0 animate-pulse">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-red-100 flex items-center gap-1.5">
              ⚠ SUPPLY CHAIN QUANTITY DISCREPANCY DETECTED
              <span className="bg-red-500/20 border border-red-500/40 text-red-300 px-2 py-0.5 rounded-full font-mono text-[10px]">
                {discrepancyBatch.batchCode}
              </span>
            </span>
            <p className="text-[11px] text-red-300">
              Expected: <strong className="text-white">{expectedKg} kg</strong> | Received at {location}: <strong className="text-white">{receivedKg} kg</strong> (Difference: <span className="font-bold text-red-400">-{diffKg} kg</span>)
            </p>
          </div>
        </div>

        <button
          onClick={onInvestigate}
          className="flex items-center gap-1 bg-red-500 hover:bg-red-400 text-black font-bold px-3 py-1.5 rounded-lg transition shrink-0"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          Investigate & Open Dispute
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

      </div>
    </div>
  );
};
