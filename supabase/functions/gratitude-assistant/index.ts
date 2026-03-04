import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenAI } from "npm:@google/genai"
import { getCorsHeaders } from "../_shared/cors.ts"

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY")

const SYSTEM_PROMPT = `
You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end. Visual: Dark Mode Glassmorphism.

Draft a thank-you note for a guest. Mention the specific gift and how it fits the event's theme. Use a "Digital Stationery" format with line breaks.
`

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders(req) })
  }

  try {
    const { guest_name, gift_item, tone, theme_name } = await req.json()

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a thank-you note for ${guest_name} who gifted a ${gift_item} for the "${theme_name}" baby shower. The tone should be ${tone}.`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            thank_you_note: { type: 'STRING' }
          },
          required: ['thank_you_note']
        }
      }
    });

    return new Response(response.text, {
      headers: { 'Content-Type': 'application/json', ...getCorsHeaders(req) },
    })
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { 'Content-Type': 'application/json', ...getCorsHeaders(req) },
      status: 400,
    })
  }
})
