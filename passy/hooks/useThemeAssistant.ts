'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ChatMessage, ThemeState } from '@/types/theme';

export const useThemeAssistant = (eventId: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [themeState, setThemeState] = useState<ThemeState | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    // Initial fetch of event theme state if it exists
    const fetchEventTheme = async () => {
      const { data, error } = await supabase
        .from('events')
        .select('theme_state')
        .eq('id', eventId)
        .single();

      if (!error && data?.theme_state) {
        setThemeState(data.theme_state as unknown as ThemeState);
      }
    };

    if (eventId) fetchEventTheme();
  }, [eventId, supabase]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const { data, error } = await supabase.functions.invoke('theme-assistant', {
        body: {
          message: content,
          history: messages,
          currentTheme: themeState,
          eventId
        },
      });

      if (error) throw error;

      if (data) {
        const assistantMessage: ChatMessage = {
          id: Math.random().toString(36).substring(7),
          role: 'assistant',
          content: data.reply,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);

        if (data.newThemeState) {
          setThemeState(data.newThemeState);
          // Sync with DB
          await supabase
            .from('events')
            .update({ theme_state: data.newThemeState })
            .eq('id', eventId);
        }
      }
    } catch (err) {
      console.error('Error calling theme assistant:', err);
      const errorMessage: ChatMessage = {
        id: 'error',
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return { messages, themeState, isTyping, sendMessage };
};
