"use client";
import React from "react";
import { Send } from "lucide-react";
import { ActionTag } from "./ActionTag";
import { RoleSwitcherDropUp } from "./RoleSwitcher";

export function ChatInput({ onSend, input, setInput, tags, onTagClick }) {
  return (
    <div className="sticky bottom-0 bg-slate-950/90 backdrop-blur-md p-4 border-t border-slate-700/50">
      <div className="flex items-end gap-2 mb-3 px-2">
        <RoleSwitcherDropUp />
        <div className="h-8 w-px bg-slate-700"></div>

        <div
          className="flex-1 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex items-center gap-2">
            {tags.map((tag) => (
              <ActionTag
                key={tag.command}
                tag={tag}
                onClick={() => onTagClick(tag.command)}
              />
            ))}
          </div>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSend(input);
        }}
        className="flex items-center gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite seu pedido ou comando..."
          className="flex-1 bg-slate-800 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <button
          type="submit"
          className="w-12 h-12 flex-shrink-0 bg-cyan-600 rounded-full flex items-center justify-center text-white transition-colors hover:bg-cyan-500 active:scale-95"
        >
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
}



