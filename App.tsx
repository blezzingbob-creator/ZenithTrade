
import React, { useState, useEffect, useCallback } from 'react';
import {
  Timeframe,
  RiskProfile,
  MarketStats,
  AIAnalysisResult,
  TradeBias,
  AnalysisScores,
  CandleData
} from './types';
import { COLORS, CRYPTOS, Logo } from './constants';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import AnalysisPanel from './components/AnalysisPanel';
import CommunitySection from './components/CommunitySection';
import { getAIAnalysis } from './geminiService';

const App: React.FC = () => {
  const [selectedCrypto, setSelectedCrypto] = useState(CRYPTOS[0]);
  const [timeframe, setTimeframe] = useState<Timeframe>(Timeframe.H1);
  const [risk, setRisk] = useState<RiskProfile>(RiskProfile.Moderate);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [priceData, setPriceData] = useState<any[]>([]);
  const [marketStats, setMarketStats] = useState<MarketStats>({
    price: 64230.45,
    change24h: 2.45,
    marketCap: '$1.26T',
    volume24h: '$34.2B',
    dominance: '54.2%',
    circulatingSupply: '19.7M BTC',
    totalSupply: '21M BTC',
    ath: '$73,750',
    athDate: 'Mar 2024',
    inflationRate: '0.85%'
  });

  const runAnalysis = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      // Mock price data for Gemini context
      const now = Date.now();
      const mockPrices = Array.from({ length: 100 }, (_, i) => ({
        time: new Date(now - (100 - i) * 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        close: 60000 + Math.random() * 10000 + (i * 100), // Add trend
        open: 60000 + Math.random() * 10000,
        high: 60000 + Math.random() * 10000 + 500,
        low: 60000 + Math.random() * 10000 - 500,
        volume: Math.random() * 1000
      }));

      setPriceData(mockPrices);

      const result = await getAIAnalysis(selectedCrypto.id, timeframe, risk, mockPrices);
      setAnalysisResult(result);

      // Randomly jitter stats to simulate live feed
      setMarketStats(prev => ({
        ...prev,
        price: prev.price * (1 + (Math.random() - 0.5) * 0.001)
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  }, [selectedCrypto, timeframe, risk]);

  useEffect(() => {
    runAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCrypto]);

  return (
    <div className={`min-h-screen ${COLORS.bg} flex flex-col md:flex-row overflow-hidden`}>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8 text-indigo-500" />
          <span className="font-bold text-xl tracking-tight">ZENITH<span className="text-indigo-500">TRADE</span></span>
        </div>
        <button className="p-2 bg-slate-800 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>

      <Sidebar
        selectedCrypto={selectedCrypto}
        setSelectedCrypto={setSelectedCrypto}
        timeframe={timeframe}
        setTimeframe={setTimeframe}
        risk={risk}
        setRisk={setRisk}
      />

      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        {/* Main Workspace */}
        <div className="p-4 lg:p-6 space-y-6">
          <Dashboard
            crypto={selectedCrypto}
            stats={marketStats}
            timeframe={timeframe}
            priceData={priceData}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <AnalysisPanel
                isAnalyzing={isAnalyzing}
                result={analysisResult}
                onRefresh={runAnalysis}
                cryptoId={selectedCrypto.id}
              />
            </div>
            <div className="lg:col-span-4">
              <CommunitySection cryptoName={selectedCrypto.name} />
            </div>
          </div>
        </div>

        {/* Global Market Ticker Sticky Footer */}
        <div className="mt-auto border-t border-slate-800 bg-slate-950 p-3 flex gap-8 items-center overflow-hidden whitespace-nowrap text-xs text-slate-500 sticky bottom-0">
          <div className="flex gap-4">
            <span className="text-indigo-500 font-bold uppercase tracking-wider">Market Live:</span>
            {['DXY: 104.2 (Neutral)', 'SPX: 5240 (+0.1%)', 'US10Y: 4.2% (Hawkish)', 'Fear/Greed: 68 (Greed)'].map((item, idx) => (
              <span key={idx} className="border-r border-slate-800 pr-4">{item}</span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
