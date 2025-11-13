"use client";
import { useBarContext } from "@/context/BarContext";
import { Tips } from "@/components/applets/Tips";

export function TipsContainer() {
  const { tips, addTip } = useBarContext();
  
  const handleTip = (tipData) => {
    const newTip = {
      id: Date.now(),
      ...tipData,
      date: new Date().toISOString(),
    };
    addTip(newTip);
  };
  
  return <Tips tips={tips} onTip={handleTip} />;
}

