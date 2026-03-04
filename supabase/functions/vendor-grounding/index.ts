import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenAI } from "npm:@google/genai"

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY")

const SYSTEM_PROMPT = `
You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end. Visual: Dark Mode Glassmorphism.

Find real-world vendors for baby showers using Google Search Grounding. Provide a list of vendors for a given location, category, and theme keywords.
`

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' } })
  }

  try {
    const { location, category, theme_keywords } = await req.json()

    // Implementing actual search grounding in Gemini requires tools/googleSearchRetrieval configuration
    // For now, we'll send the request as a regular content generation.

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Find real-world vendors in ${location} for ${category} with a theme focused on ${theme_keywords}.`,
      config: {
        systemInstruction: SYSTEM_PROMPT
      }
    });

    const geminiText = response.text || "No response generated"

    return new Response(JSON.stringify({
      vendors: geminiText // In production, we'd parse this into a structured list.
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
