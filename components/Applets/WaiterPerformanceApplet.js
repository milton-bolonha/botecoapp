"use client";
import React, { useContext } from "react";
import { Trophy, Zap, DollarSign, Star } from "lucide-react";
import { BarContext } from "../../context/BarContext";
import { KpiCard } from "./KpiCard";

export function WaiterPerformanceApplet() {
  const { waiterPerformance } = useContext(BarContext);
  const { level, xp } = waiterPerformance;
  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
        <KpiCard title="Seu Nível" value={level} icon={Trophy} />
        <KpiCard title="Seu XP" value={xp} icon={Zap} />
        <KpiCard title="Ticket Médio" value="R$ 112,80" icon={DollarSign} />
        <KpiCard
          title="Avaliação Média"
          value="4.8"
          subValue="(12 avaliações)"
          icon={Star}
        />
      </div>
    </div>
  );
}



