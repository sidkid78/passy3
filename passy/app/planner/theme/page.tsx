"use client";

import ChatInterface from "../../../components/theme/ChatInterface";
import MoodBoardGrid from "../../../components/theme/MoodBoardGrid";
import { useEvent } from "../../../contexts/EventContext";
import { useThemeAssistant } from "../../../hooks/useThemeAssistant";

export default function ThemeAIPage() {
  const { eventId } = useEvent();
  const { messages, moodBoard, isTyping, generatingCategories, sendMessage } = useThemeAssistant(eventId ?? '');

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
            onSendMessage={sendMessage}
            isTyping={isTyping}
          />
        </div>
        <div className="flex flex-col h-full overflow-y-auto pr-2">
          <MoodBoardGrid data={moodBoard} generatingCategories={generatingCategories} />
        </div>
      </div>
    </div>
  );
}
