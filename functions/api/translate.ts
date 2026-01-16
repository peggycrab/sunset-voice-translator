
import { GoogleGenAI } from "@google/genai";

export async function onRequestPost(context: any) {
  try {
    const { text, targetLanguage } = await context.request.json();
    
    // 初始化 Gemini API (使用環境變數)
    const ai = new GoogleGenAI({ apiKey: context.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Translate the following text into ${targetLanguage}. Return ONLY the translated text without any explanation or quotes.\n\nText: "${text}"`,
      config: {
        temperature: 0.1,
      }
    });

    return new Response(JSON.stringify({ text: response.text }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
