"use client";
import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import { ChatInputContainer } from "@/containers/chat/ChatInputContainer";

export function AiChatInterface({ 
  history, 
  onSend, 
  renderApplet 
}) {
  const historyRef = useRef(null);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div ref={historyRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {history.map((msg) => (
          <ChatMessage 
            key={msg.id} 
            message={msg}
            renderApplet={renderApplet}
          />
        ))}
      </div>
      <ChatInputContainer onSend={onSend} />
    </div>
  );
}

