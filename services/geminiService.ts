
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { NewsCategory, NewsArticle, SubTopic } from "../types";

export const fetchLatestNews = async (category: NewsCategory, interests: SubTopic[] = []): Promise<NewsArticle[]> => {
  // Always use the API key directly from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const interestContext = interests.length > 0 
    ? `PRIORITIZE these specific sub-topics if they are relevant to this category: ${interests.join(', ')}.` 
    : '';

  const prompt = `Generate a JSON array of the 5 most recent and significant news items for the ${category} AI sector. 
  ${interestContext}
  
  Focus on:
  - Political: Regulations, EU AI Act, government policies, ethics.
  - Corporate: Tech giants (OpenAI, NVIDIA, Microsoft), startup funding, product launches.
  - Personal: AI for consumers, productivity tools, impact on daily life.
  
  Include:
  - title
  - summary: 1 short sentence.
  - fullContent: A detailed 3-4 sentence paragraph.
  - source: name of the publisher.
  - url: a realistic URL.
  - type: 'article', 'video', or 'podcast'.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            fullContent: { type: Type.STRING },
            source: { type: Type.STRING },
            url: { type: Type.STRING },
            type: { type: Type.STRING }
          },
          required: ['title', 'summary', 'fullContent', 'source', 'url', 'type']
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '[]');
    return data.map((item: any, idx: number) => ({
      ...item,
      id: `${category}-${idx}`,
      category,
      date: new Date().toLocaleDateString()
    }));
  } catch (e) {
    console.error("Failed to parse news", e);
    return [];
  }
};

export const chatWithAssistant = async (
  query: string, 
  history: { role: 'user' | 'model', text: string }[],
  useThinking: boolean = false
) => {
  // Always use the API key directly from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = useThinking ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview';
  
  const config: any = {
    tools: [{ googleSearch: {} }],
    systemInstruction: "You are the AI Insight Hub assistant. You specialize in explaining AI news across politics, corporate sectors, and personal usage. Provide concise, accurate answers with citations when possible."
  };

  if (useThinking) {
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  const response = await ai.models.generateContent({
    model,
    contents: [
      ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
      { role: 'user', parts: [{ text: query }] }
    ],
    config
  });

  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const generateSpeech = async (text: string): Promise<string> => {
  // Always use the API key directly from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          // Changed to Jessica as requested
          prebuiltVoiceConfig: { voiceName: 'Jessica' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio || '';
};
