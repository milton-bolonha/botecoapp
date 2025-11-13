import { getRolesConfig } from './settings';

/**
 * Obtém configuração de uma role específica
 */
export function getRoleConfig(roleName) {
  const config = getRolesConfig();
  return config?.roles?.[roleName] || null;
}

/**
 * Obtém view específica de uma role
 * @param {string} roleName - Nome da role (cliente, garcom, etc)
 * @param {string} viewType - Tipo de view (self, gerente, garcom, etc)
 */
export function getRoleView(roleName, viewType = 'self') {
  const roleConfig = getRoleConfig(roleName);
  if (!roleConfig) return null;
  
  return roleConfig.views?.[viewType] || roleConfig.views?.self || null;
}

/**
 * Obtém todas as tags disponíveis para uma view específica
 */
export function getRoleTags(roleName, viewType = 'self') {
  const view = getRoleView(roleName, viewType);
  return view?.tags || [];
}

/**
 * Obtém todos os applets disponíveis para uma view específica
 */
export function getRoleApplets(roleName, viewType = 'self') {
  const view = getRoleView(roleName, viewType);
  return view?.applets || [];
}

/**
 * Verifica se um applet está disponível para uma view
 */
export function isAppletAvailable(roleName, appletName, viewType = 'self') {
  const applets = getRoleApplets(roleName, viewType);
  return applets.includes(appletName);
}

