import React from 'react';
import { useWallet } from '../context/WalletContext';
import { ShieldCheck, Wallet, ChevronDown, Sparkles, Sprout } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab }) => {
  const { isConnected, address, balance, network, isSimulated, role, connect, disconnect, switchRole } = useWallet();

  return (
    <header className="sticky top-0 z-40 bg-[#080D0A]/90 backdrop-blur-md border-b border-emerald-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Tagline */}
        <div
          onClick={() => setCurrentTab('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#080D0A] rounded-[10px] flex items-center justify-center">
              <Sprout className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
              FARMTRACE <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono font-medium">MIDNIGHT ZK</span>
            </span>
            <p className="text-[10px] text-slate-400 font-medium">From Farm to City. Verified by Trust.</p>
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-farm-card/60 p-1 rounded-xl border border-emerald-900/40">
          {[
            { id: 'landing', label: 'Explore' },
            { id: 'marketplace', label: 'Marketplace' },
            { id: 'farmer', label: 'Farmer Portal' },
            { id: 'customer', label: 'My Orders' },
            { id: 'logistics', label: 'City Logistics' },
            { id: 'verifier', label: 'Verifier Auth' },
            { id: 'admin', label: 'Admin Hub' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                currentTab === tab.id
                  ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Right Side: Role Selector & Lace Wallet Button */}
        <div className="flex items-center gap-3">
          
          {/* Role Quick Switcher */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 text-xs bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 px-2.5 py-1.5 rounded-lg font-medium hover:bg-emerald-900/60 transition">
              <span className="capitalize">{role} Mode</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            
            <div className="absolute right-0 top-full mt-1 w-44 bg-farm-card border border-emerald-900/60 rounded-xl shadow-2xl py-1 hidden group-hover:block z-50">
              <div className="px-3 py-1 text-[10px] text-slate-400 font-mono border-b border-emerald-900/40">SWITCH DEMO ROLE</div>
              {(['farmer', 'customer', 'logistics', 'verifier', 'admin'] as const).map(r => (
                <button
                  key={r}
                  onClick={() => {
                    switchRole(r);
                    setCurrentTab(r === 'customer' ? 'customer' : r === 'logistics' ? 'logistics' : r === 'verifier' ? 'verifier' : r === 'admin' ? 'admin' : 'farmer');
                  }}
                  className={`w-full text-left px-3 py-1.5 text-xs capitalize flex items-center justify-between hover:bg-emerald-500/10 ${
                    role === r ? 'text-emerald-400 font-bold' : 'text-slate-300'
                  }`}
                >
                  {r}
                  {role === r && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Lace Wallet Button */}
          {isConnected ? (
            <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/40 p-1 pl-3 rounded-xl">
              <div className="flex flex-col text-right pr-1">
                <span className="text-[11px] font-mono font-semibold text-emerald-300 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400 inline" />
                  {address?.slice(0, 10)}...
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {balance} tNIGHT ({network.toUpperCase()}) {isSimulated && '• SIM'}
                </span>
              </div>
              <button
                onClick={disconnect}
                className="bg-emerald-500/10 hover:bg-red-500/20 text-slate-300 hover:text-red-300 px-2 py-1 rounded-lg text-xs font-medium transition"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              onClick={() => connect(role)}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-400 text-black font-bold text-xs px-4 py-2 rounded-xl shadow-lg shadow-emerald-500/20 hover:scale-105 transition transform"
            >
              <Wallet className="w-4 h-4" />
              Connect Lace Wallet
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
