import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenAI } from "npm:@google/genai"
import { getCorsHeaders } from "../_shared/cors.ts"

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY")

const SYSTEM_PROMPT = `
You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end. Visual: Dark Mode Glassmorphism.

Act as a luxury financial consultant. Review budget data. Identify areas for cost optimization without sacrificing luxury feel. Reference industry hacks.
`

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders(req) })
  }

  try {
    const { budget_items } = await req.json()

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Here is the current budget data: ${JSON.stringify(budget_items)}. Provide a financial health score and actionable AI intel tips.`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            financial_health_score: { type: 'NUMBER' },
            ai_intel: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  category: { type: 'STRING' },
                  tip: { type: 'STRING' },
                  impact: { type: 'STRING', enum: ['high', 'medium', 'low'] }
                },
                required: ['category', 'tip', 'impact']
              }
            }
          },
          required: ['financial_health_score', 'ai_intel']
        }
      }
    });

    return new Response(response.text, {
      headers: { 'Content-Type': 'application/json', ...getCorsHeaders(req) },
    })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    return new Response(JSON.stringify({ error: msg }), {
      headers: { 'Content-Type': 'application/json', ...getCorsHeaders(req) },
      status: 400,
    })
  }
})
