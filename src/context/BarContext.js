"use client";
import React, { useState, createContext, useContext } from "react";
import { MOCK_DATA } from "@/lib/mockData";

// Mensagem inicial
const WELCOME_MESSAGE = {
  id: "ai-welcome",
  role: "ai",
  content: "Olá! Eu sou a IA do BarOS. Como posso ajudar?",
  applet: null,
};

// Estado Global (Context)
export const BarContext = createContext();

export function BarProvider({ children }) {
  const [role, setRole] = useState("cliente");
  const [history, setHistory] = useState([WELCOME_MESSAGE]);
  const [modal, setModal] = useState(null);
  const [data, setData] = useState(MOCK_DATA);

  // Derivando estado do mock data
  const {
    menuItems = [],
    tables = [],
    kitchenOrders = [],
    waiterCalls = [],
    waiterPerformance = {},
    teamPerformance = [],
    goals = [],
    reports = [],
    kitchenTimers = [],
    coverCharge = {},
    tips = [],
    testimonials = [],
    artist = {},
  } = data;

  const { xp = 0, level = 1 } = waiterPerformance;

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
    coverCharge,
    tips,
    testimonials,
    artist,

    // Funções de Ação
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
      setData((prev) => {
        const mission = prev.waiterPerformance?.dailyMissions?.find(
          (m) => m.id === missionId
        );
        return {
          ...prev,
          waiterPerformance: {
            ...prev.waiterPerformance,
            dailyMissions: prev.waiterPerformance.dailyMissions.map((m) =>
              m.id === missionId ? { ...m, completed: true } : m
            ),
            xp: prev.waiterPerformance.xp + (mission?.xp || 0),
          },
        };
      });
    },
    addTip: (tip) => {
      setData((prev) => ({
        ...prev,
        tips: [...(prev.tips || []), tip],
      }));
    },
    addTestimonial: (testimonial) => {
      setData((prev) => ({
        ...prev,
        testimonials: [...(prev.testimonials || []), testimonial],
      }));
    },
    addMusicRequest: (request) => {
      setData((prev) => ({
        ...prev,
        artist: {
          ...prev.artist,
          musicRequests: [...(prev.artist?.musicRequests || []), request],
        },
      }));
    },
  };

  return <BarContext.Provider value={state}>{children}</BarContext.Provider>;
}

// Hook helper para usar o contexto
export function useBarContext() {
  const context = useContext(BarContext);
  if (!context) {
    throw new Error("useBarContext deve ser usado dentro de BarProvider");
  }
  return context;
}

