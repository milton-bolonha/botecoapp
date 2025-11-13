"use client";
import { useBarContext } from "@/context/BarContext";
import { Leaderboard } from "@/components/applets/Leaderboard";
import { useLeaderboard } from "@/hooks/useLeaderboard";

export function LeaderboardContainer() {
  const { teamPerformance } = useBarContext();
  const leaderboard = useLeaderboard(teamPerformance);
  
  return <Leaderboard leaderboard={leaderboard} />;
}

