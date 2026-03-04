import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenAI } from "npm:@google/genai"

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY")

const SYSTEM_PROMPT = `
You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end. Visual: Dark Mode Glassmorphism.

Act as a luxury financial consultant. Review budget data. Identify areas for cost optimization without sacrificing luxury feel. Reference industry hacks.
`

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' } })
  }

  try {
    const { budget_items } = await req.json()

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Here is the current budget data: ${JSON.stringify(budget_items)}. Provide a financial health score and actionable AI intel tips.`,
      config: {
        systemInstruction: SYSTEM_PROMPT
      }
    });

    const geminiText = response.text || "No response generated"

    return new Response(JSON.stringify({
      financial_health_score: 85, // Placeholder score
      ai_intel: geminiText
    }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    })
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      status: 400,
    })
  }
})
