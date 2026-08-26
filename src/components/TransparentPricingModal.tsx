import React from 'react';
import { AIDemandEngine } from '../services/aiEngine';
import { X, DollarSign, Sprout, Truck, Shield, AlertCircle } from 'lucide-react';

interface TransparentPricingModalProps {
  productName: string;
  customerPricePerKg: number;
  onClose: () => void;
}

export const TransparentPricingModal: React.FC<TransparentPricingModalProps> = ({
  productName,
  customerPricePerKg,
  onClose
}) => {
  const pricing = AIDemandEngine.calculatePricingBreakdown(customerPricePerKg);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-farm-card border border-emerald-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 p-1.5 rounded-lg transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b border-emerald-900/60 pb-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Transparent Price Flow</h3>
            <p className="text-xs text-emerald-400 font-mono">{productName} @ ₹{customerPricePerKg}/kg</p>
          </div>
        </div>

        <div className="space-y-3 mb-5">
          {/* Customer Total */}
          <div className="bg-emerald-950/60 border border-emerald-500/40 p-3 rounded-xl flex items-center justify-between">
            <span className="text-sm font-medium text-slate-200">Customer Total Payment</span>
            <span className="text-lg font-bold font-mono text-emerald-300">₹{customerPricePerKg.toFixed(2)}/kg</span>
          </div>

          {/* Farmer Realization */}
          <div className="bg-slate-900/80 border border-emerald-900/60 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sprout className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-xs font-semibold text-slate-100">Farmer Direct Realization</p>
                <p className="text-[10px] text-slate-400">85% directly to producer escrow</p>
              </div>
            </div>
            <span className="font-mono font-bold text-emerald-400">₹{pricing.farmerRealization.toFixed(2)}</span>
          </div>

          {/* Logistics & Hubs */}
          <div className="bg-slate-900/80 border border-emerald-900/60 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-xs font-semibold text-slate-100">Collection & City Logistics</p>
                <p className="text-[10px] text-slate-400">10% transport & hub aggregation</p>
              </div>
            </div>
            <span className="font-mono font-bold text-amber-400">₹{pricing.logisticsCost.toFixed(2)}</span>
          </div>

          {/* FarmTrace Fee */}
          <div className="bg-slate-900/80 border border-emerald-900/60 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-sky-400" />
              <div>
                <p className="text-xs font-semibold text-slate-100">FarmTrace Midnight Protocol Fee</p>
                <p className="text-[10px] text-slate-400">5% ZK state & network verification</p>
              </div>
            </div>
            <span className="font-mono font-bold text-sky-400">₹{pricing.protocolFee.toFixed(2)}</span>
          </div>
        </div>

        {/* Protocol Slogan */}
        <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-xl flex items-start gap-2 text-[11px] text-slate-300">
          <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-emerald-300">FarmTrace Transparency Commitment:</strong> FarmTrace does not promise to eliminate every cost. It makes the price flow visible and tamper-evident on Midnight.
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2 rounded-xl text-center transition"
        >
          Understand & Close
        </button>

      </div>
    </div>
  );
};
