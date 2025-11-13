"use client";
import { useBarContext } from "@/context/BarContext";
import { GoalsApplet } from "@/components/applets/GoalsApplet";

export function GoalsAppletContainer() {
  const { goals } = useBarContext();
  
  return <GoalsApplet goals={goals} />;
}

