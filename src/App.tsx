import React, { useState } from 'react';
import { WalletProvider } from './context/WalletContext';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { JudgeDemoBar } from './components/JudgeDemoBar';
import { DiscrepancyAlertBanner } from './components/DiscrepancyAlertBanner';
import { QRVerificationModal } from './components/QRVerificationModal';
import { LandingPage } from './pages/LandingPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { LogisticsDashboard } from './pages/LogisticsDashboard';
import { VerifierDashboard } from './pages/VerifierDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

const AppContent: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const { selectedBatchForQR, setSelectedBatchForQR, setActiveJudgeStep } = useApp();

  const handleInvestigateDiscrepancy = () => {
    setActiveJudgeStep(9);
    setCurrentTab('admin');
  };

  return (
    <div className="min-h-screen bg-[#080D0A] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* Top Discrepancy Alert Banner */}
      <DiscrepancyAlertBanner onInvestigate={handleInvestigateDiscrepancy} />

      {/* Main Navbar */}
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Page Routing Body */}
      <main className="flex-1">
        {currentTab === 'landing' && <LandingPage setCurrentTab={setCurrentTab} />}
        {currentTab === 'marketplace' && <MarketplacePage setCurrentTab={setCurrentTab} />}
        {currentTab === 'farmer' && <FarmerDashboard />}
        {currentTab === 'customer' && <CustomerDashboard setCurrentTab={setCurrentTab} />}
        {currentTab === 'logistics' && <LogisticsDashboard />}
        {currentTab === 'verifier' && <VerifierDashboard />}
        {currentTab === 'admin' && <AdminDashboard />}
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-900/40 bg-[#060A08] py-8 px-4 text-center text-xs text-slate-500 space-y-2 pb-24">
        <div className="flex items-center justify-center gap-2 text-slate-400 font-bold">
          <span>FARMTRACE</span>
          <span>•</span>
          <span className="text-emerald-400 font-mono">MIDNIGHT COMPACT DAPP</span>
        </div>
        <p>From Farm to City. Verified by Trust. Powered by Zero-Knowledge Proofs on Midnight Ecosystem.</p>
        <p className="text-[10px] text-slate-600">
          Disclaimer: Physical product quality is verified by authorized inspection and tamper-evident supply-chain state.
        </p>
      </footer>

      {/* Floating Judge Storytelling Walkthrough Bar */}
      <JudgeDemoBar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Global QR Provenance Verification Modal */}
      {selectedBatchForQR && (
        <QRVerificationModal
          batch={selectedBatchForQR}
          onClose={() => setSelectedBatchForQR(null)}
        />
      )}

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <WalletProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </WalletProvider>
  );
};

export default App;
