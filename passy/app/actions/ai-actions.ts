'use server';

import { createClient as createSupabaseClient } from '@supabase/supabase-js';

console.log('SUPABASE_SERVICE_ROLE_KEY present:', !!process.env.SUPABASE_SERVICE_ROLE_KEY);
console.log('NEXT_PUBLIC_SUPABASE_URL present:', !!process.env.NEXT_PUBLIC_SUPABASE_URL);

const supabaseAdmin = createSupabaseClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function generateTheme(eventId: string, message: string, history: { role: string; content: string }[]) {
  try {
    console.log('Invoking theme-assistant-v5 for event:', eventId);
    const { data, error } = await supabaseAdmin.functions.invoke('theme-assistant-v5', {
      body: {
        event_id: eventId,
        user_message: message,
        chat_history: history,
      },
    });

    if (error) {
      console.error('generateTheme Edge Function error:', error);
      throw new Error(`Edge Function error: ${error.message}`);
    }
    return data;
  } catch (err) {
    console.error('generateTheme execution error:', err);
    throw err;
  }
}

export async function generateMoodBoardImage(eventId: string, category: string, prompt: string) {
  const { data, error } = await supabaseAdmin.functions.invoke('mood-board-generator', {
    body: {
      event_id: eventId,
      category,
      prompt,
    },
  });

  if (error) {
    console.error('generateMoodBoardImage error:', error);
    throw new Error(`Edge Function error: ${error.message}`);
  }
  return data;
}

export interface BudgetItem {
  id: string;
  category: string;
  item_name: string;
  amount_planned: number;
  amount_spent: number | null;
}

export async function optimizeBudget(eventId: string, budgetItems: BudgetItem[]) {
  const { data, error } = await supabaseAdmin.functions.invoke('budget-optimizer', {
    body: { event_id: eventId, budget_items: budgetItems },
  });

  if (error) {
    console.error('optimizeBudget error:', error);
    throw new Error(`Edge Function error: ${error.message}`);
  }
  return data;
}

export async function searchVendors(location: string, category: string, keywords: string[]) {
  const { data, error } = await supabaseAdmin.functions.invoke('vendor-grounding', {
    body: { location, category, theme_keywords: keywords },
  });

  if (error) {
    console.error('searchVendors error:', error);
    throw new Error(`Edge Function error: ${error.message}`);
  }
  return data;
}

export async function generateThankYouNote(guest_name: string, gift_item: string, tone: string, theme_name: string) {
  const { data, error } = await supabaseAdmin.functions.invoke('gratitude-assistant', {
    body: { guest_name, gift_item, tone, theme_name },
  });

  if (error) {
    console.error('generateThankYouNote error:', error);
    throw new Error(`Edge Function error: ${error.message}`);
  }
  return data;
}
