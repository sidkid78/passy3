import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenAI, Type } from "npm:@google/genai"

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY")

const SYSTEM_PROMPT = `
You are "Passy," the world's most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end.

Help the user design a perfect baby shower theme. Based on their input, generate a theme with color palettes, keywords, and mood board image prompts for each of the 5 mood board categories: venue, table, invitation, cake, decor.
`

import { getCorsHeaders } from "../_shared/cors.ts"

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders(req) })
  }

  try {
    const body = await req.json()
    console.log('Incoming theme-assistant request:', JSON.stringify(body))
    const { event_id, user_message, chat_history } = body

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY })

    const history = (chat_history || []).map((m: { role: string; content: string }) => ({
      role: m.role === 'assistant' ? 'model' : m.role,
      parts: [{ text: m.content }]
    }))

    console.log('Gemini content payload:', JSON.stringify({
      history_length: history.length,
      user_message
    }))

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: user_message }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING },
            theme_update: {
              type: Type.OBJECT,
              properties: {
                colors: { type: Type.ARRAY, items: { type: Type.STRING } },
                keywords: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            mood_board_prompts: {
              type: Type.OBJECT,
              properties: {
                venue: { type: Type.STRING },
                table: { type: Type.STRING },
                invitation: { type: Type.STRING },
                cake: { type: Type.STRING },
                decor: { type: Type.STRING }
              }
            }
          }
        }
      }
    })

    const data = JSON.parse(response.text || '{}')
    return new Response(JSON.stringify({ event_id, ...data }), {
      headers: { ...getCorsHeaders(req), 'Content-Type': 'application/json' },
    })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    return new Response(JSON.stringify({ error: msg }), {
      headers: { ...getCorsHeaders(req), 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
