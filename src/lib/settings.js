import fs from 'fs';
import path from 'path';

const contentDir = path.join(process.cwd(), 'content');

/**
 * Lê um arquivo JSON de configuração (apenas no servidor)
 */
function readJsonFile(filePath) {
  try {
    // Verifica se está no servidor
    if (typeof window !== 'undefined') {
      return null;
    }
    const fullPath = path.join(contentDir, filePath);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    console.error(`Erro ao ler arquivo ${filePath}:`, error);
    return null;
  }
}

/**
 * Retorna configurações do negócio
 */
export function getBusinessSettings() {
  return readJsonFile('settings/business.json');
}

/**
 * Retorna configurações gerais
 */
export function getGeneralSettings() {
  return readJsonFile('settings/general.json');
}

/**
 * Retorna configurações de tema
 */
export function getThemeSettings() {
  return readJsonFile('settings/theme.json');
}

/**
 * Retorna configuração de roles
 */
export function getRolesConfig() {
  return readJsonFile('settings/roles.json');
}

/**
 * Retorna dados mockados
 */
export function getMockData() {
  return readJsonFile('data/mockData.json');
}

