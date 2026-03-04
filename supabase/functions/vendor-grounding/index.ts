import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenAI } from "npm:@google/genai"
import { getCorsHeaders } from "../_shared/cors.ts"

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY")

const SYSTEM_PROMPT = `
You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end. Visual: Dark Mode Glassmorphism.

Find real-world vendors for baby showers using Google Search Grounding. Provide a list of vendors for a given location, category, and theme keywords. Ensure the vendors exist and are currently operating.
`

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders(req) })
  }

  try {
    const { location, category, theme_keywords } = await req.json()

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Find real-world vendors in ${location} for ${category} with a theme focused on ${theme_keywords}. Return a structured list of vendors with names, descriptions, match scores, and verified links.`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            vendors: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  name: { type: 'STRING' },
                  description: { type: 'STRING' },
                  match_score: { type: 'NUMBER', description: '0-100 score' },
                  website_url: { type: 'STRING' },
                  grounding_metadata: { type: 'STRING' }
                },
                required: ['name', 'match_score', 'website_url']
              }
            }
          },
          required: ['vendors']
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
