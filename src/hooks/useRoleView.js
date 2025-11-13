"use client";
import { useMemo } from 'react';

// Configuração temporária de tags por role (será carregado do JSON depois)
const ROLE_TAGS = {
  cliente: {
    self: [
      { nome: "Cardápio", icon: "Layout", command: "ver cardápio" },
      { nome: "Minha Conta", icon: "ShoppingCart", command: "ver minha conta" },
      { nome: "Chamar Garçom", icon: "Bell", command: "chamar garçom" },
      { nome: "Enviar um Drink", icon: "Award", command: "enviar um drink" },
      { nome: "Avaliar", icon: "Star", command: "avaliar" },
    ]
  },
  garcom: {
    self: [
      { nome: "Ver Mesas", icon: "Grid", command: "ver mesas" },
      { nome: "Pedidos Pendentes", icon: "Clock", command: "ver pedidos pendentes" },
      { nome: "Minhas Missões", icon: "Trophy", command: "minhas missões" },
      { nome: "Performance", icon: "TrendingUp", command: "minha performance" },
    ]
  },
  cozinha: {
    self: [
      { nome: "Pedidos a Fazer", icon: "ListOrdered", command: "ver pedidos cozinha" },
      { nome: "Tempos", icon: "Calendar", command: "ver tempos de preparo" },
      { nome: "Estoque Baixo", icon: "Package", command: "ver estoque baixo" },
    ]
  },
  gerente: {
    self: [
      { nome: "Dashboard", icon: "BarChart2", command: "ver dashboard" },
      { nome: "Performance da Equipe", icon: "Users", command: "performance da equipe" },
      { nome: "Ranking Global", icon: "Trophy", command: "ver ranking global" },
      { nome: "Metas", icon: "Target", command: "definir metas" },
      { nome: "Relatórios", icon: "Download", command: "relatórios" },
    ]
  },
};

/**
 * Hook para gerenciar visões de roles
 * @param {string} roleName - Nome da role atual
 * @param {string} viewType - Tipo de view (self, gerente, garcom, etc)
 */
export function useRoleView(roleName, viewType = 'self') {
  return useMemo(() => {
    const roleConfig = ROLE_TAGS[roleName] || {};
    const tags = roleConfig[viewType] || roleConfig.self || [];
    
    return {
      currentView: roleConfig[viewType] || roleConfig.self,
      tags,
      applets: [],
      viewType,
      roleName
    };
  }, [roleName, viewType]);
}

