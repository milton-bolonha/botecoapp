"use client";
import { Trophy, Zap, DollarSign, Star } from "lucide-react";
import { KpiCard } from "@/components/shared/KpiCard";
import { formatCurrency } from "@/lib/utils";

export function WaiterPerformanceApplet({ 
  level, 
  xp, 
  averageTicket, 
  averageRating,
  totalRatings 
}) {
  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
        <KpiCard title="Seu Nível" value={level} icon={Trophy} />
        <KpiCard title="Seu XP" value={xp} icon={Zap} />
        <KpiCard title="Ticket Médio" value={formatCurrency(averageTicket)} icon={DollarSign} />
        <KpiCard
          title="Avaliação Média"
          value={averageRating?.toFixed(1) || "0"}
          subValue={totalRatings ? `(${totalRatings} avaliações)` : undefined}
          icon={Star}
        />
      </div>
    </div>
  );
}

