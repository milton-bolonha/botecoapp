"use client";
import { useBarContext } from "@/context/BarContext";
import { TeamPerformanceApplet } from "@/components/applets/TeamPerformanceApplet";

export function TeamPerformanceAppletContainer() {
  const { teamPerformance } = useBarContext();
  
  return <TeamPerformanceApplet team={teamPerformance} />;
}

