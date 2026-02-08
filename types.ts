
export enum Timeframe {
  M5 = '5m', M15 = '15m', M30 = '30m',
  H1 = '1h', H4 = '4h',
  W1 = '1w', W2 = '2w',
  MO1 = '1m', MO6 = '6m', MO12 = '12m'
}

export enum AnalysisType {
  Technical = 'Technical',
  Fundamental = 'Fundamental',
  Sentiment = 'Sentiment',
  Whale = 'Whale Activity',
  Macro = 'Macro'
}

export enum RiskProfile {
  Conservative = 'Conservative',
  Moderate = 'Moderate',
  Aggressive = 'Aggressive'
}

export interface MarketStats {
  price: number;
  change24h: number;
  marketCap: string;
  volume24h: string;
  dominance: string;
  circulatingSupply: string;
  totalSupply: string;
  ath: string;
  athDate: string;
  inflationRate: string;
}

export interface AnalysisScores {
  technical: number; // 0-100
  fundamental: number;
  sentiment: number;
  whale: number;
  macro: number;
  aggregated: number;
}

export enum TradeBias {
  StrongBuy = 'Strong Buy',
  Buy = 'Buy',
  Hold = 'Hold',
  Sell = 'Sell',
  StrongSell = 'Strong Sell'
}

export interface AIAnalysisResult {
  bias: TradeBias;
  confidence: number;
  shortTermBias: string;
  midTermBias: string;
  longTermBias: string;
  suggestedStrategy: string;
  invalidationLevels: number[];
  smartIndicators: string[];
  narrativeTags: string[];
  reasoning: string;
}

export interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
