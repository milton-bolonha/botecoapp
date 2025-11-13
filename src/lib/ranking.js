/**
 * Calcula score de ranking para um garçom
 */
export function calculateWaiterScore(waiter) {
  const salesScore = waiter.sales || 0;
  const ratingScore = (waiter.rating || 0) * 100;
  const xpScore = waiter.xp || 0;
  const tipsScore = (waiter.tips || 0) * 2;
  
  return salesScore + ratingScore + xpScore + tipsScore;
}

/**
 * Calcula ranking de garçons
 */
export function calculateWaiterRanking(teamPerformance) {
  if (!Array.isArray(teamPerformance)) return [];
  
  return teamPerformance
    .map(waiter => ({
      ...waiter,
      score: calculateWaiterScore(waiter)
    }))
    .sort((a, b) => b.score - a.score)
    .map((waiter, index) => ({
      ...waiter,
      position: index + 1
    }));
}

/**
 * Obtém top N do ranking
 */
export function getTopRanking(teamPerformance, topN = 3) {
  const ranking = calculateWaiterRanking(teamPerformance);
  return ranking.slice(0, topN);
}

/**
 * Obtém posição de um garçom específico no ranking
 */
export function getWaiterPosition(teamPerformance, waiterId) {
  const ranking = calculateWaiterRanking(teamPerformance);
  const waiter = ranking.find(w => w.id === waiterId);
  return waiter ? waiter.position : null;
}

/**
 * Calcula ranking por categoria
 */
export function calculateRankingByCategory(teamPerformance, category) {
  const ranking = calculateWaiterRanking(teamPerformance);
  
  return ranking.map(waiter => ({
    ...waiter,
    categoryValue: getCategoryValue(waiter, category)
  })).sort((a, b) => b.categoryValue - a.categoryValue);
}

function getCategoryValue(waiter, category) {
  switch (category) {
    case 'sales':
      return waiter.sales || 0;
    case 'rating':
      return waiter.rating || 0;
    case 'xp':
      return waiter.xp || 0;
    case 'tips':
      return waiter.tips || 0;
    default:
      return calculateWaiterScore(waiter);
  }
}

