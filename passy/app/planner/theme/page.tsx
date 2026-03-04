"use client";

import { useState } from "react";
import ChatInterface from "@/components/theme/ChatInterface";
import MoodBoardGrid from "@/components/theme/MoodBoardGrid";
import { createClient } from "@/lib/supabase/client";

export default function ThemeAIPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [messages, setMessages] = useState<any[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const [moodBoards] = useState([
    { id: '1', category: 'Venue', imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80', isActivelyGenerating: false },
    { id: '2', category: 'Decor', imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8892bc3cb7?auto=format&fit=crop&q=80', isActivelyGenerating: false },
    { id: '3', category: 'Cake', imageUrl: '', isActivelyGenerating: true },
  ]);

  const supabase = createClient();

  const handleSendMessage = async (content: string) => {
    const userMessage = { id: Date.now().toString(), role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const { data, error } = await supabase.functions.invoke('theme-assistant', {
        body: {
          event_id: 'demo-event',
          user_message: content,
          chat_history: messages
        }
      });

      if (error) throw error;

      if (data?.message) {
        setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: data.message }]);
      }

      if (data?.mood_board_prompts) {
        console.log("Got mood boards from AI: ", data.mood_board_prompts);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: 'Oops, something went wrong matching the theme. Please try again.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)] animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">AI Theme Assistant</h1>
        <p className="text-white/60">Chat with Passy to generate your perfect baby shower aesthetic.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
        <div className="flex flex-col h-full overflow-hidden">
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isTyping={isTyping}
          />
        </div>
        <div className="flex flex-col h-full overflow-y-auto pr-2">
          {/* @ts-expect-error we are ignoring the complex prop types for rapid structural build */}
          <MoodBoardGrid boards={moodBoards} />
        </div>
      </div>
    </div>
  );
}
