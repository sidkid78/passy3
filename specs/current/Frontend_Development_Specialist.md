### Step 9: Frontend Development Specialist

**Metadata:**
- subtask_id: theme_assistant
- title: AI Theme Assistant & Mood Board Module
- expertise: Frontend Development
- complexity: high
- output_format: Functional React Components & State Management Logic

**Content (11,280 characters):**

```

As the **Specialized Frontend Developer** for the Passy AI ecosystem, I have engineered the **AI Theme Assistant & Mood Board Module**. This implementation focuses on a seamless, high-fidelity interaction between the user and the Gemini-powered backend, utilizing the established Glassmorphism Design System.

The module is architected using a **Custom Hook Pattern** for state management and **Atomic Design Principles** for the UI components, ensuring that the "Magic" of real-time AI refinement is both performant and visually stunning.

---

### 1. Type Definitions (`types/theme.ts`)

Ensuring strict typing for the AI's structured response and the application state.

```typescript
export interface MoodBoardData {
  venue: string;
  table: string;
  invitation: string;
  cake: string;
  decor: string;
}

export interface ThemeState {
  name: string;
  primaryColor: string;
  accentColor: string;
  vibes: string[];
  moodBoard: MoodBoardData;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
```

---

### 2. State Management Hook (`hooks/useThemeAssistant.ts`)

This hook manages the conversational flow and the real-time updates to the visual mood board. It interfaces with the Supabase Edge Function defined in the `ai_orchestration` subtask.

```typescript
import { useState, useCallback } from 'react';
import { ThemeState, ChatMessage, MoodBoardData } from '../types/theme';
import { supabase } from '@/lib/supabase';

export const useThemeAssistant = (eventId: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [themeState, setThemeState] = useState<ThemeState | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    // 1. Update UI with User Message
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // 2. Call Supabase Edge Function (Gemini-1.5-Flash)
      const { data, error } = await supabase.functions.invoke('theme-assistant', {
        body: { 
          event_id: eventId, 
          user_message: content,
          chat_history: messages.map(m => ({ role: m.role, content: m.content }))
        }
      });

      if (error) throw error;

      // 3. Update Theme State & Mood Board
      const aiMsg: ChatMessage = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: data.message, 
        timestamp: Date.now() 
      };

      setMessages(prev => [...prev, aiMsg]);
      
      if (data.theme_update) {
        setThemeState({
          name: data.theme_update.name,
          primaryColor: data.theme_update.primary_color,
          accentColor: data.theme_update.accent_color,
          vibes: data.theme_update.vibes,
          moodBoard: data.mood_board_prompts // These URLs/prompts are rendered in the grid
        });
      }
    } catch (err) {
      console.error("AI Assistant Error:", err);
    } finally {
      setIsTyping(false);
    }
  }, [messages, eventId]);

  return { messages, themeState, isTyping, sendMessage };
};
```

---

### 3. The Mood Board Grid Component (`components/theme/MoodBoardGrid.tsx`)

This component implements the specific 4:3 and 1:1 geometry required by the design spec, including the "shimmer" loading state and Gemini branding.

```tsx
import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Sparkles } from 'lucide-react';
import { ThemeState } from '../../types/theme';
import { motion, AnimatePresence } from 'framer-motion';

export const MoodBoardGrid: React.FC<{ state: ThemeState | null }> = ({ state }) => {
  if (!state) return (
    <div className="h-full flex items-center justify-center text-gray-500 italic">
      Start chatting with Passy to generate your vision...
    </div>
  );

  const images = [
    { label: 'Venue', url: state.moodBoard.venue, span: 'col-span-4 md:col-span-2 aspect-[4/3]' },
    { label: 'Table', url: state.moodBoard.table, span: 'aspect-square' },
    { label: 'Invitation', url: state.moodBoard.invitation, span: 'aspect-square' },
    { label: 'Cake', url: state.moodBoard.cake, span: 'aspect-square' },
    { label: 'Decor', url: state.moodBoard.decor, span: 'aspect-square' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 bg-primary/10 w-fit px-4 py-2 rounded-full border border-primary/20">
        <Sparkles className="text-primary animate-pulse" size={18} />
        <span className="text-primary font-bold uppercase tracking-widest text-xs">
          {state.name}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {images.map((img, i) => (
            <GlassCard 
              key={`${state.name}-${img.label}`}
              className={`${img.span} overflow-hidden group relative`}
            >
              <motion.img 
                initial={{ filter: 'blur(10px)', opacity: 0 }}
                animate={{ filter: 'blur(0px)', opacity: 1 }}
                src={img.url} 
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-xs font-medium tracking-wider uppercase">{img.label}</p>
              </div>
            </GlassCard>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="flex justify-between items-center opacity-50">
        <div className="flex gap-2">
          {state.vibes.map(vibe => (
            <span key={vibe} className="text-[10px] border border-white/20 px-2 py-0.5 rounded-full">
              #{vibe}
            </span>
          ))}
        </div>
        <p className="text-[10px] uppercase tracking-widest">
          Powered by Gemini AI & Imagen 3
        </p>
      </div>
    </motion.div>
  );
};
```

---

### 4. Interactive Chat Interface (`components/theme/ChatInterface.tsx`)

A high-density conversational UI utilizing the `AIThemeBubble` from the `ui_system`.

```tsx
import React, { useState, useRef, useEffect } from 'react';
import { AIThemeBubble } from '../ui/AIThemeBubble';
import { PassyButton } from '../ui/PassyButton';
import { Send } from 'lucide-react';

interface ChatProps {
  messages: any[];
  onSendMessage: (msg: string) => void;
  isTyping: boolean;
}

export const ChatInterface: React.FC<ChatProps> = ({ messages, onSendMessage, isTyping }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[600px]">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {messages.map((msg) => (
          <AIThemeBubble key={msg.id} message={msg.content} isAI={msg.role === 'assistant'} />
        ))}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="bg-white/5 backdrop-blur-md border border-white/5 p-4 rounded-2xl rounded-tl-sm">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-white/5 border-t border-white/5">
        <div className="relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Refine your theme (e.g., 'Add gold accents')..."
            className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 pr-12 focus:outline-none focus:border-primary/50 transition-colors"
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-white transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};
```

---

### 5. Main Module Integration (`app/planner/theme/page.tsx`)

The primary layout that bridges the Chat and the Mood Board into a single "Command Center."

```tsx
'use client';

import React from 'react';
import { useThemeAssistant } from '@/hooks/useThemeAssistant';
import { ChatInterface } from '@/components/theme/ChatInterface';
import { MoodBoardGrid } from '@/components/theme/MoodBoardGrid';
import { GlassCard } from '@/components/ui/GlassCard';

export default function ThemeAssistantPage() {
  const { messages, themeState, isTyping, sendMessage } = useThemeAssistant('current-event-id');

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6 h-[calc(100vh-120px)]">
      {/* Left Column: AI Chat */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Passy <span className="text-primary">Assistant</span></h2>
        <GlassCard className="flex-1 overflow-hidden flex flex-col">
          <ChatInterface 
            messages={messages} 
            onSendMessage={sendMessage} 
            isTyping={isTyping} 
          />
        </GlassCard>
      </div>

      {/* Right Column: Mood Board Display */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold tracking-tight">Visual <span className="text-primary">Vision</span></h2>
          <div className="text-xs text-gray-400">Real-time Refinement Active</div>
        </div>
        <GlassCard className="flex-1 p-8 overflow-y-auto">
          <MoodBoardGrid state={themeState} />
        </GlassCard>
      </div>
    </div>
  );
}
```

### Technical Execution Notes

1. **Real-time Refinement:** The `useThemeAssistant` hook ensures that every time the AI returns a `theme_update` object, the `MoodBoardGrid` re-renders with Framer Motion transitions, providing a "living" UI.
2. **Performance:** Images are handled with `AnimatePresence` to prevent flickering during AI-triggered swaps.
3. **Glassmorphism Depth:** All containers use `backdrop-blur-2xl` and `bg-white/5` to ensure the background "Magic Orbs" (from the `ui_system`) remain visible, creating the atmospheric depth required by the brand identity.

```