import React, { useState } from 'react';
import { CanvasContainer } from '../components/3d/CanvasContainer';
import { FarmToCityHeroScene } from '../components/3d/FarmToCityHero';
import { InteractiveBatchCrate } from '../components/3d/InteractiveBatchCrate';
import { SupplyChain3DMapScene } from '../components/3d/SupplyChain3DMap';
import { ZKPrivacyVaultScene } from '../components/3d/ZKPrivacyVault3D';
import { Sprout, ShieldCheck, Truck, Lock, ArrowRight, CheckCircle2, TrendingUp, Sparkles, Eye, EyeOff } from 'lucide-react';

interface LandingPageProps {
  setCurrentTab: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setCurrentTab }) => {
  const [activeHeroTab, setActiveHeroTab] = useState<number>(1);

  return (
    <div className="space-y-16 pb-24">
      
      {/* HERO SECTION WITH 3D FARM-TO-CITY SCENE */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B150F] via-[#080D0A] to-[#080D0A] pt-10 pb-16 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              BUILT ON MIDNIGHT ECOSYSTEM • PRIVACY-FIRST AGRICULTURAL DAPP
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Know Where Your Food Comes From.{' '}
              <span className="gradient-text-emerald block">Verified by Trust.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-300">
              FarmTrace connects farmers directly with city customers while providing privacy-preserving, verifiable product provenance, transparent pricing, and supply-chain integrity.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setCurrentTab('marketplace')}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-400 text-black font-extrabold px-6 py-3 rounded-xl text-sm shadow-xl shadow-emerald-500/20 hover:scale-105 transition transform"
              >
                Explore Marketplace
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentTab('farmer')}
                className="flex items-center gap-2 bg-farm-card border border-emerald-500/40 text-emerald-300 font-bold px-6 py-3 rounded-xl text-sm hover:bg-emerald-500/10 transition"
              >
                Farmer Portal
              </button>
            </div>
          </div>

          {/* 3D FARM-TO-CITY INTERACTIVE SCENE */}
          <div className="relative bg-farm-card/80 border border-emerald-500/30 rounded-3xl p-4 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3 mb-2 px-4">
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                INTERACTIVE 3D FARM-TO-CITY LANDSCAPE
              </span>
              <div className="flex items-center gap-2 text-xs">
                {['1. Grown', '2. Verified', '3. Tracked', '4. Delivered'].map((label, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveHeroTab(idx + 1)}
                    className={`px-2.5 py-1 rounded-lg transition font-medium ${
                      activeHeroTab === idx + 1
                        ? 'bg-emerald-500 text-black font-bold'
                        : 'text-slate-400 hover:text-white bg-white/5'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <CanvasContainer className="w-full h-[420px]">
              <FarmToCityHeroScene activeSection={activeHeroTab} />
            </CanvasContainer>
          </div>

        </div>
      </section>

      {/* PROBLEM & SOLUTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Core Problem */}
          <div className="bg-farm-card border border-red-900/40 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">The Fragmented Agriculture Problem</h3>
              <p className="text-sm text-slate-300 mb-4">
                Farmers struggle to reach city markets directly and suffer heavy price cuts from opaque intermediaries. Meanwhile, urban consumers cannot verify product origins, harvest dates, or certification authenticity.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">❌ Opaque pricing and middleman exploitation</li>
                <li className="flex items-center gap-2">❌ Risk of food fraud and unverified claims</li>
                <li className="flex items-center gap-2">❌ Logistics inefficiency and high spoilage rates</li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-red-400 font-mono">
              Opaque Systems • Fragmented Trust
            </div>
          </div>

          {/* FarmTrace Solution */}
          <div className="bg-farm-card border border-emerald-500/40 rounded-2xl p-6 shadow-xl flex flex-col justify-between glow-emerald">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <Sprout className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">The FarmTrace Midnight Solution</h3>
              <p className="text-sm text-slate-300 mb-4">
                FarmTrace connects Farmers → Collection Hubs → City Hubs → City Customers. Private state on Midnight allows verifying certificates and identity without exposing sensitive personal data.
              </p>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2 text-emerald-300">✓ 85% Direct Price Realization for Farmers</li>
                <li className="flex items-center gap-2 text-emerald-300">✓ QR Provenance verified by Zero-Knowledge Proofs</li>
                <li className="flex items-center gap-2 text-emerald-300">✓ Automatic Weight Discrepancy Alerts</li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-emerald-900/60 text-xs text-emerald-400 font-mono">
              Verified by Midnight ZK • Tamper-Evident Ledger
            </div>
          </div>

        </div>
      </section>

      {/* WHY MIDNIGHT & PRIVACY MODEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-950/60 via-farm-card to-slate-950 border border-emerald-500/40 rounded-3xl p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">WHY MIDNIGHT BLOCKCHAIN?</span>
              <h2 className="text-3xl font-extrabold text-white">
                Verify More. Reveal Less.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Conventional blockchains expose all data publicly. FarmTrace leverages Midnight’s Compact smart contracts and zero-knowledge proofs to allow selective disclosure: verify agricultural claims without publishing private farmer details, phone numbers, or business secrets.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900/40">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 mb-1">
                    <Eye className="w-3.5 h-3.5 text-sky-400" /> Public Information
                  </div>
                  <p className="text-[11px] text-slate-400">Product category, batch ID, price, harvest date, public milestones.</p>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900/40">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 mb-1">
                    <EyeOff className="w-3.5 h-3.5 text-emerald-400" /> Private Information
                  </div>
                  <p className="text-[11px] text-slate-400">Farmer personal ID, exact GPS coords, customer identity, cert docs.</p>
                </div>
              </div>
            </div>

            {/* 3D ZK PRIVACY VAULT VISUALIZER */}
            <div className="lg:col-span-6 bg-farm-dark/80 border border-emerald-500/30 rounded-2xl p-4 min-h-[320px]">
              <CanvasContainer className="w-full h-[300px]">
                <ZKPrivacyVaultScene />
              </CanvasContainer>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE BATCH INSPECTOR SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Interactive 3D Batch Object</h2>
          <p className="text-xs text-slate-400">Click the 3D produce crate below to inspect real-time provenance details</p>
        </div>
        <div className="max-w-md mx-auto bg-farm-card border border-emerald-500/30 rounded-2xl p-4 min-h-[300px]">
          <CanvasContainer className="w-full h-[280px]">
            <InteractiveBatchCrate />
          </CanvasContainer>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6 pt-6">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-3xl p-8 shadow-2xl text-black">
          <h2 className="text-3xl font-extrabold mb-2">Bring the Farm Closer to the City</h2>
          <p className="text-sm font-medium mb-6 opacity-90 max-w-xl mx-auto">
            Empower local farmers with fair pricing while enjoying fresh produce backed by verifiable Midnight provenance.
          </p>
          <button
            onClick={() => setCurrentTab('marketplace')}
            className="bg-black text-emerald-300 font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-xl hover:scale-105 transition transform"
          >
            Start Exploring Marketplace
          </button>
        </div>
      </section>

    </div>
  );
};
