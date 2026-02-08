
import React from 'react';

export const COLORS = {
  bg: 'bg-slate-950',
  card: 'bg-slate-900',
  border: 'border-slate-800',
  textPrimary: 'text-slate-100',
  textSecondary: 'text-slate-400',
  bullish: 'text-emerald-500',
  bearish: 'text-rose-500',
  neutral: 'text-amber-500',
  accent: 'text-indigo-500',
  accentBg: 'bg-indigo-600',
};

export const CRYPTOS = [
  { id: 'BTC', name: 'Bitcoin', icon: '₿' },
  { id: 'ETH', name: 'Ethereum', icon: 'Ξ' },
  { id: 'SOL', name: 'Solana', icon: '◎' },
  { id: 'LINK', name: 'Chainlink', icon: '⬡' },
  { id: 'BNB', name: 'Binance Coin', icon: '◈' },
  { id: 'XRP', name: 'Ripple', icon: '✕' },
];

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 2L2 12H5V22H19V12H22L12 2Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 6L16 10H14V16H10V10H8L12 6Z" fill="currentColor" />
    <circle cx="12" cy="19" r="2" fill="currentColor" />
    <path d="M4 22L8 18M20 22L16 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
