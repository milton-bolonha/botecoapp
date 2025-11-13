"use client";
import React, { useContext } from "react";
import { Bot } from "lucide-react";
import { BarContext } from "../../context/BarContext";
import { ROLES_CONFIG } from "../../config/roles";
import { MenuApplet } from "../Applets/MenuApplet";
import { BillApplet } from "../Applets/BillApplet";
import { SendDrinkApplet } from "../Applets/SendDrinkApplet";
import { TableGridApplet } from "../Applets/TableGridApplet";
import { WaiterCallApplet } from "../Applets/WaiterCallApplet";
import { GamificationApplet } from "../Applets/GamificationApplet";
import { KitchenOrderApplet } from "../Applets/KitchenOrderApplet";
import { DashboardApplet } from "../Applets/DashboardApplet";
import { StockApplet } from "../Applets/StockApplet";
import { RatingApplet } from "../Applets/RatingApplet";
import { WaiterPerformanceApplet } from "../Applets/WaiterPerformanceApplet";
import { KitchenTimersApplet } from "../Applets/KitchenTimersApplet";
import { TeamPerformanceApplet } from "../Applets/TeamPerformanceApplet";
import { ReportsApplet } from "../Applets/ReportsApplet";
import { GoalsApplet } from "../Applets/GoalsApplet";

export function ChatMessage({ message }) {
  const { role, content, applet } = message;
  const { setModal } = useContext(BarContext);
  const isAI = role === "ai";
  const currentRoleConfig =
    ROLES_CONFIG[isAI ? "ai" : role] || ROLES_CONFIG.cliente;

  const Icon = isAI ? Bot : currentRoleConfig.icone;
  const bgColor = isAI ? "bg-slate-800" : currentRoleConfig.corBg;
  const align = isAI ? "items-start" : "items-end";
  const iconOrder = isAI ? "order-1" : "order-2";
  const textOrder = isAI ? "order-2" : "order-1";
  const textAlign = isAI ? "text-left" : "text-right";

  const renderApplet = () => {
    if (!applet) return null;

    switch (applet) {
      case "menu":
        return <MenuApplet />;
      case "minha-conta":
        return <BillApplet />;
      case "enviar-drink":
        return <SendDrinkApplet />;
      case "mesas":
        return (
          <TableGridApplet
            onTableClick={(id) => setModal({ type: "table", tableId: id })}
          />
        );
      case "chamados":
        return <WaiterCallApplet />;
      case "gamification":
        return <GamificationApplet />;
      case "pedidos-cozinha":
        return <KitchenOrderApplet />;
      case "dashboard":
        return <DashboardApplet />;
      case "estoque-geral":
        return <StockApplet />;
      case "estoque-cozinha":
        return <StockApplet category="cozinha" />;
      case "avaliar":
        return <RatingApplet />;
      case "performance-garcom":
        return <WaiterPerformanceApplet />;
      case "tempos-cozinha":
        return <KitchenTimersApplet />;
      case "performance-equipe":
        return <TeamPerformanceApplet />;
      case "relatorios":
        return <ReportsApplet />;
      case "metas":
        return <GoalsApplet />;
      default:
        return null;
    }
  };

  return (
    <div className={`flex flex-col ${align}`}>
      <div className="flex items-start gap-3 max-w-2xl">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${bgColor} ${iconOrder}`}
        >
          <Icon className={`w-6 h-6 ${currentRoleConfig.cor}`} />
        </div>
        <div className={`flex flex-col ${textOrder} ${textAlign}`}>
          <div className={`p-4 rounded-xl ${bgColor}`}>
            <p className="text-gray-100">{content}</p>
          </div>
          {applet && (
            <div
              className={`mt-3 p-4 rounded-xl border border-slate-700 ${bgColor} w-full`}
            >
              {renderApplet()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



