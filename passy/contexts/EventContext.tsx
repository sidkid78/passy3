'use client';

import React, { createContext, useContext } from 'react';

export interface Event {
  id: string;
  name: string;
  event_date: string | null;
  budget_total: number;
  theme_state: Record<string, unknown>;
}

interface EventContextValue {
  event: Event;
  eventId: string;
  userName: string; 
}

const EventContext = createContext<EventContextValue | null>(null);

export function EventProvider({
  children,
  event,
  userName,
}: {
  children: React.ReactNode;
  event: Event;
  userName: string;
}) {
  return (
    <EventContext.Provider value={{ event, eventId: event.id, userName }}>
      {children}
    </EventContext.Provider>
  );
}

export function useEvent(): EventContextValue {
  const ctx = useContext(EventContext);
  if (!ctx) throw new Error('useEvent must be used inside EventProvider');
  return ctx;
}
