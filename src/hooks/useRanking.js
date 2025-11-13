"use client";
import { useMemo } from 'react';
import { calculateWaiterRanking, getTopRanking, getWaiterPosition } from '@/lib/ranking';

/**
 * Hook para gerenciar ranking de garçons
 * @param {Array} teamPerformance - Array com performance da equipe
 * @param {number} topN - Número de top posições a retornar
 */
export function useRanking(teamPerformance = [], topN = 10) {
  return useMemo(() => {
    const fullRanking = calculateWaiterRanking(teamPerformance);
    const topRanking = getTopRanking(teamPerformance, topN);
    
    return {
      fullRanking,
      topRanking,
      getPosition: (waiterId) => getWaiterPosition(teamPerformance, waiterId)
    };
  }, [teamPerformance, topN]);
}

