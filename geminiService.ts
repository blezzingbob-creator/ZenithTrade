
import { GoogleGenAI, Type } from "@google/genai";
import { TradeBias, AIAnalysisResult, Timeframe, RiskProfile } from "./types";

const apiKey = (process.env.API_KEY as string) || (process.env.GEMINI_API_KEY as string) || "";
export const isAIOffline = !apiKey;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const mockFromPrices = (crypto: string, timeframe: Timeframe, risk: RiskProfile, priceData: any[]): AIAnalysisResult => {
  const closes = priceData?.map((d: any) => d.close).filter((v: any) => typeof v === 'number') || [];
  const last = closes.slice(-10);
  const delta = last.length > 1 ? last[last.length - 1] - last[0] : 0;
  const pct = last.length > 1 ? (delta / last[0]) * 100 : 0;
  const bullish = pct > 0.5;
  const strong = Math.abs(pct) > 2.5;
  const bias = bullish ? (strong ? TradeBias.StrongBuy : TradeBias.Buy) : (strong ? TradeBias.StrongSell : TradeBias.Sell);
  const confidence = Math.min(95, Math.max(40, Math.round(Math.abs(pct) * 10 + 50)));
  const mid = bullish ? 'Bullish with higher lows' : 'Bearish with lower highs';
  const long = bullish ? 'Structurally bullish trend intact' : 'Structurally bearish trend intact';
  const base = closes.length ? closes[closes.length - 1] : 100;
  const invalidation = bullish ? [+(base * 0.97).toFixed(2), +(base * 0.94).toFixed(2)] : [+(base * 1.03).toFixed(2), +(base * 1.06).toFixed(2)];
  const indicators = bullish ? ['Watch RSI > 50 support', 'MA20 > MA50 confirmation'] : ['RSI < 50 resistance', 'MA20 < MA50 confirmation'];
  const tags = bullish ? ['Momentum', 'Accumulation'] : ['Distribution', 'Risk-Off'];
  return {
    bias,
    confidence,
    shortTermBias: bullish ? 'Short-term Bullish' : 'Short-term Bearish',
    midTermBias: mid,
    longTermBias: long,
    suggestedStrategy: bullish ? (risk === RiskProfile.Aggressive ? 'Scalping' : 'Swing') : (risk === RiskProfile.Conservative ? 'Wait and see' : 'Position'),
    invalidationLevels: invalidation,
    smartIndicators: indicators,
    narrativeTags: tags,
    reasoning: `Generated locally for ${crypto} on ${timeframe} based on recent ${pct.toFixed(2)}% move.`
  };
};

export const getAIAnalysis = async (
  crypto: string,
  timeframe: Timeframe,
  risk: RiskProfile,
  priceData: any[]
): Promise<AIAnalysisResult> => {
  const prompt = `
    Act as a senior crypto market analyst with 20 years of experience.
    Analyze ${crypto} on the ${timeframe} timeframe for a user with a ${risk} risk profile.
    Current simplified price context: ${JSON.stringify(priceData.slice(-5))}
    
    You must provide:
    1. A clear Trade Bias (Strong Buy, Buy, Hold, Sell, Strong Sell).
    2. A Confidence Percentage (0-100).
    3. Short-term, Mid-term, and Long-term bias descriptions.
    4. A Suggested Trading Strategy (Scalping, Swing, Position, or Long-term hold).
    5. Two price levels that would invalidate this bias.
    6. Smart indicator suggestions (e.g., "Watch RSI for 40 support").
    7. Current trending narratives (e.g., "AI", "RWA").
    8. A concise reasoning summary.
  `;

  if (!ai) {
    return mockFromPrices(crypto, timeframe, risk, priceData);
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bias: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            shortTermBias: { type: Type.STRING },
            midTermBias: { type: Type.STRING },
            longTermBias: { type: Type.STRING },
            suggestedStrategy: { type: Type.STRING },
            invalidationLevels: { 
              type: Type.ARRAY, 
              items: { type: Type.NUMBER } 
            },
            smartIndicators: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            narrativeTags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            reasoning: { type: Type.STRING }
          },
          required: ["bias", "confidence", "reasoning"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      bias: result.bias as TradeBias || TradeBias.Hold,
      confidence: result.confidence || 50,
      shortTermBias: result.shortTermBias || "Neutral",
      midTermBias: result.midTermBias || "Neutral",
      longTermBias: result.longTermBias || "Neutral",
      suggestedStrategy: result.suggestedStrategy || "Wait and see",
      invalidationLevels: result.invalidationLevels || [],
      smartIndicators: result.smartIndicators || [],
      narrativeTags: result.narrativeTags || [],
      reasoning: result.reasoning || "Analysis complete."
    };
  } catch {
    return mockFromPrices(crypto, timeframe, risk, priceData);
  }
};
