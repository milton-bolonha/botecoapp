"use client";
import { useBarContext } from "@/context/BarContext";
import { KitchenTimersApplet } from "@/components/applets/KitchenTimersApplet";

export function KitchenTimersAppletContainer() {
  const { kitchenTimers } = useBarContext();
  
  return <KitchenTimersApplet timers={kitchenTimers} />;
}

