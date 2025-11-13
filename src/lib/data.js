import { getMockData } from './settings';

let cachedData = null;

/**
 * Carrega dados mockados (com cache)
 */
export function loadMockData() {
  if (cachedData) {
    return cachedData;
  }
  cachedData = getMockData();
  return cachedData;
}

/**
 * Reseta cache de dados
 */
export function resetDataCache() {
  cachedData = null;
}

