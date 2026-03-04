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
