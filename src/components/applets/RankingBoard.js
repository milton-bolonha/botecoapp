"use client";
import { Trophy, Medal, Award } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export function RankingBoard({ ranking = [] }) {
  const getMedal = (position) => {
    switch (position) {
      case 1:
        return <Medal className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-gray-500">#{position}</span>;
    }
  };

  return (
    <div className="space-y-3 animate-fade-in">
      <h3 className="text-lg font-semibold text-cyan-400 mb-4">
        Ranking da Equipe
      </h3>
      <div className="space-y-2">
        {ranking.map((waiter, index) => (
          <div
            key={waiter.id}
            className={`flex items-center justify-between p-3 rounded-lg ${
              index < 3 ? "bg-slate-700 border-2" : "bg-slate-800"
            } ${
              index === 0 ? "border-yellow-400" :
              index === 1 ? "border-gray-400" :
              index === 2 ? "border-amber-600" : "border-transparent"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                {getMedal(waiter.position)}
              </div>
              <div>
                <p className="font-medium text-white">{waiter.nome}</p>
                <p className="text-sm text-gray-400">
                  Nível {waiter.level} • {waiter.xp} XP
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-green-400">
                {formatCurrency(waiter.sales)}
              </p>
              <p className="text-xs text-gray-400">
                ⭐ {waiter.rating}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

