"use client";
import { AiChatInterfaceContainer } from "@/containers/chat/AiChatInterfaceContainer";
import { AppModalsContainer } from "@/containers/modals/AppModalsContainer";

export default function Home() {
  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 font-sans text-gray-200">
      <AiChatInterfaceContainer />
      <AppModalsContainer />
    </div>
  );
}

