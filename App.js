"use client";
import React from "react";
import { BarProvider } from "./context/BarContext";
import { AiChatInterface } from "./components/AiChatInterface";
import { AppModals } from "./components/Modals/AppModals";

// --- Componente Principal da App ---
export default function App() {
  return (
    <BarProvider>
      <div className="h-screen w-screen flex flex-col bg-slate-950 font-sans text-gray-200">
        <AiChatInterface />
        <AppModals />
      </div>
    </BarProvider>
  );
}
