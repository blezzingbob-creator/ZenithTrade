
import { GoogleGenAI, Type } from "@google/genai";
import { TradeBias, AIAnalysisResult, Timeframe, RiskProfile } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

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
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};
