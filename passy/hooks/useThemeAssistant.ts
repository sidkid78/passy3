'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '../lib/supabase/client';
import type { ChatMessage, MoodBoardData, ThemeState } from '../types/theme';
import { Json } from '@/types/supabase';
import { generateTheme, generateMoodBoardImage } from '../app/actions/ai-actions';

export const useThemeAssistant = (eventId: string) => {
  const supabase = createClient();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [themeState, setThemeState] = useState<ThemeState | null>(null);
  const [moodBoard, setMoodBoard] = useState<MoodBoardData | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  // Track which categories are actively generating an image
  const [generatingCategories, setGeneratingCategories] = useState<Set<keyof MoodBoardData>>(new Set());

  // Load existing theme state & mood boards on mount
  useEffect(() => {
    if (!eventId) return;

    const init = async () => {
      // Fetch saved theme state from the event
      const { data: eventData } = await supabase
        .from('events')
        .select('theme_state')
        .eq('id', eventId)
        .single();

      if (eventData?.theme_state) {
        setThemeState(eventData.theme_state as unknown as ThemeState);
      }

      // Fetch saved mood board images
      const { data: boardData } = await supabase
        .from('mood_boards')
        .select('category, image_url')
        .eq('event_id', eventId)
        .eq('is_active', true);

      if (boardData && boardData.length > 0) {
        const boardMap = boardData.reduce((acc, row) => {
          acc[row.category as keyof MoodBoardData] = row.image_url;
          return acc;
        }, {} as MoodBoardData);
        setMoodBoard(boardMap);
      }
    };

    init();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId]);

  // Internal helper: generate one mood board image and update state as it resolves
  const generateMoodBoardImageLocal = useCallback(async (
    category: keyof MoodBoardData,
    prompt: string
  ) => {
    setGeneratingCategories(prev => new Set(prev).add(category));
    try {
      const imgData = await generateMoodBoardImage(eventId, category as string, prompt);

      if (imgData?.image_url) {
        setMoodBoard(prev => ({
          venue: '', table: '', invitation: '', cake: '', decor: '',
          ...(prev ?? {}),
          [category]: imgData.image_url,
        }));
      }
    } catch (err) {
      console.error(`Error generating ${category} image:`, err);
    } finally {
      setGeneratingCategories(prev => {
        const next = new Set(prev);
        next.delete(category);
        return next;
      });
    }
  }, [eventId]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const data = await generateTheme(
        eventId,
        content,
        messages.map(m => ({ role: m.role, content: m.content }))
      );

      if (data?.message) {
        const assistantMsg: ChatMessage = {
          id: Math.random().toString(36).substring(7),
          role: 'assistant',
          content: data.message,
          timestamp: Date.now(),
        };
        setMessages(prev => [...prev, assistantMsg]);
      }

      // Persist theme colour/keyword updates to the event
      if (data?.theme_update) {
        const newTheme: ThemeState = {
          name: data.theme_update.name ?? themeState?.name ?? '',
          primaryColor: data.theme_update.colors?.[0] ?? themeState?.primaryColor ?? '',
          accentColor: data.theme_update.colors?.[1] ?? themeState?.accentColor ?? '',
          vibes: data.theme_update.keywords ?? themeState?.vibes ?? [],
          moodBoard: moodBoard ?? { venue: '', table: '', invitation: '', cake: '', decor: '' },
        };
        setThemeState(newTheme);
        await supabase
          .from('events')
          .update({ theme_state: newTheme as unknown as Json })
          .eq('id', eventId);
      }

      // Trigger all 5 mood board images in parallel — board updates stream in as each resolves
      if (data?.mood_board_prompts) {
        const prompts = data.mood_board_prompts as Record<string, string>;
        const categories = (['venue', 'table', 'invitation', 'cake', 'decor'] as (keyof MoodBoardData)[]);
        await Promise.allSettled(
          categories
            .filter(cat => prompts[cat])
            .map(cat => generateMoodBoardImageLocal(cat, prompts[cat]))
        );
      }
    } catch (err) {
      console.error('Theme assistant error:', err);
      setMessages(prev => [...prev, {
        id: 'error-' + Date.now(),
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please try again.",
        timestamp: Date.now(),
      }]);
    } finally {
      setIsTyping(false);
    }
  }, [messages, themeState, moodBoard, eventId, supabase, generateMoodBoardImageLocal]);

  return {
    messages,
    themeState,
    moodBoard,
    isTyping,
    generatingCategories,
    sendMessage,
  };
};
