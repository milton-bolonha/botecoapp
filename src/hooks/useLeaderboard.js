"use client";
import { useMemo } from 'react';
import { calculateRankingByCategory, getTopRanking } from '@/lib/ranking';

/**
 * Hook para gerenciar leaderboard completo
 * @param {Array} teamPerformance - Array com performance da equipe
 * @param {string} category - Categoria do ranking (sales, rating, xp, tips)
 */
export function useLeaderboard(teamPerformance = [], category = null) {
  return useMemo(() => {
    if (category) {
      return calculateRankingByCategory(teamPerformance, category);
    }
    
    // Retorna ranking geral
    const salesRanking = calculateRankingByCategory(teamPerformance, 'sales');
    const ratingRanking = calculateRankingByCategory(teamPerformance, 'rating');
    const xpRanking = calculateRankingByCategory(teamPerformance, 'xp');
    const tipsRanking = calculateRankingByCategory(teamPerformance, 'tips');
    
    return {
      overall: getTopRanking(teamPerformance, 10),
      bySales: salesRanking.slice(0, 10),
      byRating: ratingRanking.slice(0, 10),
      byXP: xpRanking.slice(0, 10),
      byTips: tipsRanking.slice(0, 10)
    };
  }, [teamPerformance, category]);
}

