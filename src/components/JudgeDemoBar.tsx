import React from 'react';
import { useApp } from '../context/AppContext';
import { useWallet } from '../context/WalletContext';
import { Play, ChevronRight, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';

interface JudgeDemoBarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const JUDGE_STEPS = [
  { step: 1, label: '3D Story Hero', tab: 'landing', role: 'farmer', desc: 'Open 3D Farm-to-City interactive landscape' },
  { step: 2, label: 'Farmer Dashboard', tab: 'farmer', role: 'farmer', desc: 'Enter Farmer Portal & view active batches' },
  { step: 3, label: 'Create Tomato Batch', tab: 'farmer', role: 'farmer', desc: 'Register Batch FT-2026-00124 (500 kg Vine Tomatoes)' },
  { step: 4, label: 'Verify Privacy Claims', tab: 'verifier', role: 'verifier', desc: 'Issue ZK verified identity & certificate without exposing PII' },
  { step: 5, label: 'Marketplace Listing', tab: 'marketplace', role: 'farmer', desc: 'Inspect transparent price breakdown (Customer: ₹40, Farmer: ₹34)' },
  { step: 6, label: 'Customer Order', tab: 'marketplace', role: 'customer', desc: 'Place customer order for 5 kg fresh tomatoes' },
  { step: 7, label: 'City Logistics Track', tab: 'logistics', role: 'logistics', desc: 'Track custody movement: Farmer → Collection → City Hub' },
  { step: 8, label: 'Discrepancy Alert', tab: 'logistics', role: 'logistics', desc: 'Simulate 30 kg weight discrepancy (500 kg sent vs 470 kg received!)' },
  { step: 9, label: 'Dispute Investigation', tab: 'admin', role: 'admin', desc: 'Open dispute & review Midnight tamper-evident audit timeline' },
  { step: 10, label: 'QR Provenance Scan', tab: 'customer', role: 'customer', desc: 'Scan batch QR code to inspect verifiable origin & timeline' },
  { step: 11, label: 'ZK Selective Proof', tab: 'landing', role: 'customer', desc: 'Show: Verified without revealing unnecessary private data' },
  { step: 12, label: '3D Trust Visual', tab: 'landing', role: 'admin', desc: 'Conclude on interactive 3D Privacy Vault' }
] as const;

export const JudgeDemoBar: React.FC<JudgeDemoBarProps> = ({ setCurrentTab }) => {
  const { activeJudgeStep, setActiveJudgeStep, setSelectedBatchForQR, batches } = useApp();
  const { switchRole } = useWallet();

  const currentStepInfo = JUDGE_STEPS.find(s => s.step === activeJudgeStep) || JUDGE_STEPS[0];

  const handleStepClick = async (stepNum: number) => {
    setActiveJudgeStep(stepNum);
    const target = JUDGE_STEPS.find(s => s.step === stepNum);
    if (target) {
      await switchRole(target.role as any);
      setCurrentTab(target.tab);

      if (target.step === 10) {
        const tomatoBatch = batches.find(b => b.batchCode === 'FT-2026-00124') || batches[0];
        setSelectedBatchForQR(tomatoBatch);
      }
    }
  };

  const handleNext = () => {
    if (activeJudgeStep < 12) {
      handleStepClick(activeJudgeStep + 1);
    }
  };

  const handlePrev = () => {
    if (activeJudgeStep > 1) {
      handleStepClick(activeJudgeStep - 1);
    }
  };

  return (
    <aside className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl bg-farm-dark/95 border border-emerald-500/40 backdrop-blur-xl rounded-2xl shadow-2xl p-3 text-xs">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Step Info */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 text-black font-extrabold flex items-center justify-center text-sm shadow-md shadow-emerald-500/30">
            {activeJudgeStep}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-100 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                JUDGE DEMO: {currentStepInfo.label}
              </span>
              <span className="bg-emerald-900/60 border border-emerald-600/40 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] uppercase font-mono">
                {currentStepInfo.role}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{currentStepInfo.desc}</p>
          </div>
        </div>

        {/* Stepper Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={activeJudgeStep === 1}
            className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-slate-300 font-medium transition"
          >
            Back
          </button>

          <div className="hidden md:flex items-center gap-1">
            {JUDGE_STEPS.map(s => (
              <button
                key={s.step}
                onClick={() => handleStepClick(s.step)}
                title={s.label}
                className={`w-6 h-6 rounded-full text-[10px] font-bold transition flex items-center justify-center ${
                  activeJudgeStep === s.step
                    ? 'bg-emerald-400 text-black ring-2 ring-emerald-300'
                    : s.step < activeJudgeStep
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-700/60'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                {s.step < activeJudgeStep ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : s.step}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={activeJudgeStep === 12}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold shadow-md shadow-emerald-500/20 transition"
          >
            {activeJudgeStep === 12 ? 'Completed' : 'Next Step'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </aside>
  );
};
