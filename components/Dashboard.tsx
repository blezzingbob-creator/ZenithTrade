
import React from 'react';
import { MarketStats, Timeframe } from '../types';
import { COLORS } from '../constants';
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip, AreaChart, Area, XAxis, CartesianGrid } from 'recharts';

interface DashboardProps {
  crypto: any;
  stats: MarketStats;
  timeframe: Timeframe;
  priceData: any[];
}

const Dashboard: React.FC<DashboardProps> = ({ crypto, stats, timeframe, priceData }) => {
  // Mock mini sparkline
  const sparklineData = Array.from({ length: 20 }, (_, i) => ({ val: 50 + Math.random() * 20 }));

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-3xl">{crypto.icon}</span>
            <h1 className="text-3xl font-bold">{crypto.name}</h1>
            <span className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-sm font-mono mt-1">{crypto.id}/USDT</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-mono font-bold">${stats.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <span className={`text-lg font-medium ${stats.change24h >= 0 ? COLORS.bullish : COLORS.bearish}`}>
              {stats.change24h >= 0 ? '▲' : '▼'} {Math.abs(stats.change24h)}%
            </span>
          </div>
        </div>

        <div className="flex gap-4 h-16 w-full lg:w-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line
                type="monotone"
                dataKey="val"
                stroke={stats.change24h >= 0 ? '#10b981' : '#f43f5e'}
                strokeWidth={2}
                dot={false}
              />
              <YAxis hide domain={['dataMin', 'dataMax']} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6 h-96 relative overflow-hidden`}>
        <div className="absolute top-6 left-6 z-10">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Price Action ({timeframe})</h3>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={priceData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              minTickGap={30}
            />
            <YAxis
              domain={['auto', 'auto']}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              width={60}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Area
              type="monotone"
              dataKey="close"
              stroke="#6366f1"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPrice)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {[
          { label: 'Market Cap', value: stats.marketCap },
          { label: 'Volume (24h)', value: stats.volume24h },
          { label: 'ATH', value: stats.ath, sub: stats.athDate },
          { label: 'Dominance', value: stats.dominance },
          { label: 'Inflation', value: stats.inflationRate },
        ].map((item, idx) => (
          <div key={idx} className={`${COLORS.card} border ${COLORS.border} rounded-xl p-4 transition-all hover:border-slate-700`}>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
            <p className="text-lg font-mono font-bold text-slate-100">{item.value}</p>
            {item.sub && <p className="text-[10px] text-slate-500 mt-1 uppercase">{item.sub}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
