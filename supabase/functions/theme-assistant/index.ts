import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenAI } from "npm:@google/genai"

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY")

const SYSTEM_PROMPT = `
You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end. Visual: Dark Mode Glassmorphism.

Generate a comprehensive baby shower theme. Provide a 5-part vision board description (Venue, Table, Invitation, Cake, Decor), optimized for image generation with "cinematic lighting" and "glassmorphism" style. Suggest 3-color hex palette and 5 vendor keywords.
`

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' } })
  }

  try {
    const { event_id, user_message, chat_history } = await req.json()

    // Map chat history, ensuring proper role naming for GoogleGenAI
    const contents = [
      ...chat_history.map((msg: any) => ({ role: msg.role === 'user' ? 'user' : 'model', parts: [{ text: msg.content }] })),
      { role: 'user', parts: [{ text: user_message }] }
    ];

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT
      }
    });

    const geminiText = response.text || "No response generated"

    // Parse the response into structured data if possible, or return as is for now
    // In a real scenario, we'd use JSON mode or prompt for JSON format.

    return new Response(JSON.stringify({
      message: geminiText,
      theme_update: {}, // Placeholder
      mood_board_prompts: [] // Placeholder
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
