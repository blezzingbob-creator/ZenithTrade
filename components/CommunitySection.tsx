
import React, { useEffect, useMemo, useState } from 'react';
import { COLORS } from '../constants';

interface CommunitySectionProps {
  cryptoName: string;
}

const CommunitySection: React.FC<CommunitySectionProps> = ({ cryptoName }) => {
  const storageKey = useMemo(() => `community:${cryptoName}`, [cryptoName]);
  const [comments, setComments] = useState(() => {
    try {
      const raw = typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) : null;
      return raw ? JSON.parse(raw) : [
        { id: 1, user: 'CryptoKing', rep: 4.8, text: 'EMA cross on 4H looking lethal. Expecting breakout.', type: 'bull', verified: true },
        { id: 2, user: 'BearsRUs', rep: 3.2, text: 'Macro is too heavy right now. CPI next week will crush this.', type: 'bear', verified: false },
        { id: 3, user: 'AlphaSeeker', rep: 5.0, text: 'Whale inflows to exchanges spiking. Be careful of local top.', type: 'neutral', verified: true },
      ];
    } catch {
      return [
        { id: 1, user: 'CryptoKing', rep: 4.8, text: 'EMA cross on 4H looking lethal. Expecting breakout.', type: 'bull', verified: true },
        { id: 2, user: 'BearsRUs', rep: 3.2, text: 'Macro is too heavy right now. CPI next week will crush this.', type: 'bear', verified: false },
        { id: 3, user: 'AlphaSeeker', rep: 5.0, text: 'Whale inflows to exchanges spiking. Be careful of local top.', type: 'neutral', verified: true },
      ];
    }
  });

  const [input, setInput] = useState('');

  const handlePost = () => {
    if (!input) return;
    setComments([{ id: Date.now(), user: 'You', rep: 0, text: input, type: 'neutral', verified: false }, ...comments]);
    setInput('');
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(comments));
    } catch {}
  }, [comments, storageKey]);

  return (
    <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl flex flex-col h-[600px]`}>
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
        <h2 className="font-bold text-sm uppercase tracking-widest text-slate-400">Crowd Analysis</h2>
        <span className="text-[10px] px-2 py-0.5 bg-slate-800 rounded-full text-slate-500 font-bold uppercase tracking-widest">Verified Analysts Only</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {comments.map(c => (
          <div key={c.id} className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/50 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${c.type === 'bull' ? COLORS.bullish : c.type === 'bear' ? COLORS.bearish : 'bg-slate-500'}`}></span>
                <span className="text-xs font-bold text-slate-200">{c.user}</span>
                {c.verified && (
                  <svg className="w-3 h-3 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                )}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">REP: {c.rep.toFixed(1)}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{c.text}</p>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900/30">
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Share analysis on ${cryptoName}...`}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-all pr-12"
          />
          <button 
            onClick={handlePost}
            className="absolute right-2 top-2 p-1 text-indigo-500 hover:text-indigo-400 transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;
