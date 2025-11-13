"use client";
import { useBarContext } from "@/context/BarContext";
import { WaiterPerformanceApplet } from "@/components/applets/WaiterPerformanceApplet";

export function WaiterPerformanceAppletContainer() {
  const { waiterPerformance } = useBarContext();
  const { level, xp } = waiterPerformance;
  
  return (
    <WaiterPerformanceApplet
      level={level}
      xp={xp}
      averageTicket={112.80}
      averageRating={4.8}
      totalRatings={12}
    />
  );
}

