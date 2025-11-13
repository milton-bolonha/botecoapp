"use client";
import React, { useState, createContext } from "react";
import { MOCK_DATA } from "../config/mockData";
import { WELCOME_MESSAGE } from "../config/roles";

// --- Estado Global (Context) ---
export const BarContext = createContext();

export function BarProvider({ children }) {
  const [role, setRole] = useState("cliente");
  const [history, setHistory] = useState([WELCOME_MESSAGE]);
  const [modal, setModal] = useState(null); // ex: { type: 'table', tableId: 2 }
  const [data, setData] = useState(MOCK_DATA);

  // Derivando estado do mock data para simulação
  const {
    menuItems,
    tables,
    kitchenOrders,
    waiterCalls,
    waiterPerformance,
    teamPerformance,
    goals,
    reports,
    kitchenTimers,
  } = data;
  const { xp, level } = waiterPerformance;

  const state = {
    role,
    setRole,
    history,
    setHistory,
    modal,
    setModal,
    menuItems,
    tables,
    kitchenOrders,
    waiterCalls,
    xp,
    level,
    waiterPerformance,
    teamPerformance,
    goals,
    reports,
    kitchenTimers,

    // Funções de Ação (simuladas)
    updateTableStatus: (tableId, status) => {
      setData((prev) => ({
        ...prev,
        tables: prev.tables.map((t) =>
          t.id === tableId ? { ...t, status } : t
        ),
      }));
    },
    updateOrderStatus: (orderId, status) => {
      setData((prev) => ({
        ...prev,
        kitchenOrders: prev.kitchenOrders.map((o) =>
          o.id === orderId ? { ...o, status } : o
        ),
      }));
    },
    completeMission: (missionId) => {
      setData((prev) => ({
        ...prev,
        waiterPerformance: {
          ...prev.waiterPerformance,
          dailyMissions: prev.waiterPerformance.dailyMissions.map((m) =>
            m.id === missionId ? { ...m, completed: true } : m
          ),
          xp:
            prev.waiterPerformance.xp +
            (prev.waiterPerformance.dailyMissions.find(
              (m) => m.id === missionId
            )?.xp || 0),
        },
      }));
    },
  };

  return <BarContext.Provider value={state}>{children}</BarContext.Provider>;
}



