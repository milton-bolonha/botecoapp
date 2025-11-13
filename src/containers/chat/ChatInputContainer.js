"use client";
import { useState } from "react";
import { useBarContext } from "@/context/BarContext";
import { ChatInput } from "@/components/chat/ChatInput";
import { useRoleView } from "@/hooks/useRoleView";

export function ChatInputContainer({ onSend }) {
  const { role } = useBarContext();
  const [input, setInput] = useState("");
  const { tags = [] } = useRoleView(role, "self");
  
  const handleSend = (text) => {
    if (!text.trim()) return;
    onSend(text);
    setInput("");
  };
  
  const handleTagClick = (command) => {
    handleSend(command);
  };
  
  return (
    <ChatInput
      onSend={handleSend}
      input={input}
      setInput={setInput}
      tags={tags}
      onTagClick={handleTagClick}
    />
  );
}

