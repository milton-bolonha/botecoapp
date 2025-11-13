"use client";
import { useBarContext } from "@/context/BarContext";
import { GamificationApplet } from "@/components/applets/GamificationApplet";

export function GamificationAppletContainer() {
  const { waiterPerformance, completeMission } = useBarContext();
  const { xp, level, xpToNextLevel, dailyMissions } = waiterPerformance;
  
  return (
    <GamificationApplet
      level={level}
      xp={xp}
      xpToNextLevel={xpToNextLevel}
      missions={dailyMissions}
      onCompleteMission={completeMission}
    />
  );
}

