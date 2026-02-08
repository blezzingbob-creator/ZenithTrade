
import React from 'react';
import { Timeframe, RiskProfile } from '../types';
import { COLORS, CRYPTOS, Logo } from '../constants';

interface SidebarProps {
  selectedCrypto: any;
  setSelectedCrypto: (c: any) => void;
  timeframe: Timeframe;
  setTimeframe: (t: Timeframe) => void;
  risk: RiskProfile;
  setRisk: (r: RiskProfile) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  selectedCrypto,
  setSelectedCrypto,
  timeframe,
  setTimeframe,
  risk,
  setRisk,
}) => {
  return (
    <aside className="w-full md:w-72 border-r border-slate-800 bg-slate-900/30 flex flex-col shrink-0">
      <div className="hidden md:flex items-center gap-3 p-6 border-b border-slate-800">
        <Logo className="w-8 h-8 text-indigo-500" />
        <span className="font-bold text-xl tracking-tight">ZENITH<span className="text-indigo-500">TRADE</span></span>
      </div>

      <div className="p-4 space-y-6 overflow-y-auto">
        {/* Asset Selection */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Select Asset</label>
          <div className="space-y-1">
            {CRYPTOS.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCrypto(c)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                  selectedCrypto.id === c.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg w-6">{c.icon}</span>
                  <span className="font-medium">{c.name}</span>
                </div>
                <span className="text-xs opacity-60 font-mono">{c.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Timeframe */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Timeframe</label>
          <div className="grid grid-cols-4 gap-1">
            {Object.values(Timeframe).map(t => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`p-1.5 rounded text-[11px] font-mono border transition-all ${
                  timeframe === t 
                  ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' 
                  : 'bg-slate-800/50 border-transparent text-slate-500 hover:border-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Risk Profile */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Risk Strategy</label>
          <div className="flex flex-col gap-2">
            {Object.values(RiskProfile).map(r => (
              <button
                key={r}
                onClick={() => setRisk(r)}
                className={`px-3 py-2 rounded-lg text-sm text-left transition-all border ${
                  risk === r 
                  ? 'bg-slate-800 border-indigo-500/50 text-indigo-400' 
                  : 'bg-transparent border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* System Settings */}
        <div className="pt-4 border-t border-slate-800">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Live Automation</label>
          <div className="space-y-3">
            {[
              { name: 'Whale Alerts', active: true },
              { name: 'Macro Releases', active: true },
              { name: 'On-chain Inflow', active: false },
            ].map(feed => (
              <div key={feed.name} className="flex items-center justify-between text-xs">
                <span className="text-slate-400">{feed.name}</span>
                <div className={`w-8 h-4 rounded-full relative cursor-pointer ${feed.active ? 'bg-indigo-500' : 'bg-slate-700'}`}>
                   <div className={`absolute w-3 h-3 bg-white rounded-full top-0.5 transition-all ${feed.active ? 'left-4.5' : 'left-0.5'}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        v2.5.4 AI Engine Active
      </div>
    </aside>
  );
};

export default Sidebar;
