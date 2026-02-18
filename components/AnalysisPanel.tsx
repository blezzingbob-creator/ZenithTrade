
import React from 'react';
import { AIAnalysisResult, TradeBias } from '../types';
import { COLORS } from '../constants';
import { isAIOffline } from '../geminiService';

interface AnalysisPanelProps {
  isAnalyzing: boolean;
  result: AIAnalysisResult | null;
  onRefresh: () => void;
  cryptoId: string;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ isAnalyzing, result, onRefresh, cryptoId }) => {
  if (isAnalyzing) {
    return (
      <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl h-[500px] flex flex-col items-center justify-center p-8 text-center space-y-6 animate-pulse`}>
        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <div>
          <h2 className="text-xl font-bold mb-2">Analyzing {cryptoId} Deep Data...</h2>
          <p className="text-slate-500 max-w-sm">Aggregating Technical indicators, Sentiment NLP, Whale wallets, and Macro trends.</p>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const biasColors = {
    [TradeBias.StrongBuy]: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/50',
    [TradeBias.Buy]: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    [TradeBias.Hold]: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    [TradeBias.Sell]: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    [TradeBias.StrongSell]: 'text-rose-400 bg-rose-400/10 border-rose-400/50',
  };

  return (
    <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl overflow-hidden shadow-2xl`}>
      <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-lg">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <h2 className="font-bold text-lg uppercase tracking-tight">AI Aggregated Signal</h2>
          {isAIOffline && (
            <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full border border-amber-500/30 text-amber-400 bg-amber-500/10 uppercase tracking-widest">
              AI offline fallback
            </span>
          )}
        </div>
        <button 
          onClick={onRefresh}
          className="text-xs text-slate-500 hover:text-slate-100 flex items-center gap-2 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          Recalculate
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Main Bias & Confidence */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-40 h-40 shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                strokeDasharray={440} 
                strokeDashoffset={440 - (440 * result.confidence) / 100} 
                strokeLinecap="round"
                className="text-indigo-500 transition-all duration-1000" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">{result.confidence}%</span>
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Confidence</span>
            </div>
          </div>

          <div className="flex-1 space-y-4 text-center md:text-left">
            <div>
              <span className={`inline-block px-4 py-1.5 rounded-full border text-xl font-bold mb-3 ${biasColors[result.bias]}`}>
                {result.bias}
              </span>
              <p className="text-slate-300 leading-relaxed italic">"{result.reasoning}"</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
               {result.narrativeTags.map(tag => (
                 <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-400 rounded-md border border-slate-700">#{tag}</span>
               ))}
            </div>
          </div>
        </div>

        {/* Multi-Timeframe Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Short Term', val: result.shortTermBias },
            { label: 'Mid Term', val: result.midTermBias },
            { label: 'Long Term', val: result.longTermBias },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
              <p className={`font-bold ${item.val.includes('Bullish') ? COLORS.bullish : item.val.includes('Bearish') ? COLORS.bearish : COLORS.neutral}`}>{item.val}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Strategy & Levels */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2">Trading Plan</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Strategy:</span>
                <span className="font-bold text-indigo-400">{result.suggestedStrategy}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Invalidation Levels:</span>
                <div className="flex gap-2">
                  {result.invalidationLevels.map(lvl => (
                    <span key={lvl} className="font-mono text-rose-400 bg-rose-400/10 px-2 py-0.5 rounded">${lvl}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Smart Indicators */}
          <div className="space-y-4">
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2">Smart Indicators</h3>
             <ul className="space-y-2">
               {result.smartIndicators.map((ind, i) => (
                 <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                   <span className="text-indigo-500 mt-0.5">●</span>
                   {ind}
                 </li>
               ))}
             </ul>
          </div>
        </div>

        {/* Divergence Engine (Unique Feature) */}
        <div className="bg-slate-900 border border-indigo-500/20 rounded-xl p-5 flex items-center justify-between">
           <div className="flex gap-4 items-center">
             <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">🐳</div>
             <div>
                <h4 className="font-bold text-sm">Whale vs Retail Divergence</h4>
                <p className="text-[11px] text-slate-500">Whales are currently accumulating while retail volume decreases.</p>
             </div>
           </div>
           <div className="text-right">
              <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-1 rounded">BULLISH DIVERGENCE</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPanel;
