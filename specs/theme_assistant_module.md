# Passy AI Theme Assistant & Mood Board Module

This document outlines the implementation for the AI-driven theme generation and interactive mood board system.

---

## 1. Type Definitions (`types/theme.ts`)

```typescript
export interface MoodBoardData {
  venue: string; table: string; invitation: string; cake: string; decor: string;
}

export interface ThemeState {
  name: string; primaryColor: string; accentColor: string; vibes: string[]; moodBoard: MoodBoardData;
}

export interface ChatMessage {
  id: string; role: 'user' | 'assistant'; content: string; timestamp: number;
}
```

---

## 2. State Management Hook (`hooks/useThemeAssistant.ts`)

```typescript
export const useThemeAssistant = (eventId: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [themeState, setThemeState] = useState<ThemeState | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (content: string) => {
    // 1. Update UI with user message
    // 2. Call Supabase Edge Function 'theme-assistant' with context
    // 3. Update Theme State & Mood Board with AI response
  };

  return { messages, themeState, isTyping, sendMessage };
};
```

---

## 3. The Mood Board Grid Component (`components/theme/MoodBoardGrid.tsx`)

- **Design:** Implements the 4:3 (Venue) and 1:1 (others) layout.
- **Animations:** Uses Framer Motion for real-time AI-triggered updates.
- **Visuals:** Renders images within GlassCards with shimmer loading states.

---

## 4. Interactive Chat Interface (`components/theme/ChatInterface.tsx`)

- **Goal:** Conversational UI for theme refinement.
- **Features:** Input field for user prompts, scrolling list of AIThemeBubbles, typing indicators.

---

## 5. Main Module Integration (`app/planner/theme/page.tsx`)

- **Layout:** Two-column dashboard. Left column: AI Chat; Right column: Visual Mood Board Grid.
- **State:** Bridges Chat and Mood Board using `useThemeAssistant`.
- **Styling:** Adheres to Glassmorphism depth and atmospheric layering.
