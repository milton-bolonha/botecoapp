"use client";
import { useBarContext } from "@/context/BarContext";
import { RankingBoard } from "@/components/applets/RankingBoard";
import { useRanking } from "@/hooks/useRanking";

export function RankingBoardContainer() {
  const { teamPerformance } = useBarContext();
  const { topRanking } = useRanking(teamPerformance, 10);
  
  return <RankingBoard ranking={topRanking} />;
}

