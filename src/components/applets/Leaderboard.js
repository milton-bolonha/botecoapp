"use client";
import { Trophy, TrendingUp } from "lucide-react";

export function Leaderboard({ leaderboard }) {
  return (
    <div className="space-y-4 animate-fade-in">
      <h3 className="text-xl font-semibold text-cyan-400 mb-4">
        Board de Liderança
      </h3>
      
      {leaderboard?.overall && (
        <div>
          <h4 className="text-md font-semibold text-gray-300 mb-2">Geral</h4>
          <div className="space-y-2">
            {leaderboard.overall.slice(0, 5).map((waiter, index) => (
              <div
                key={waiter.id}
                className="flex items-center justify-between p-3 bg-slate-700 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">#{waiter.position}</span>
                  <span className="font-medium text-white">{waiter.nome}</span>
                </div>
                <Trophy className="w-5 h-5 text-yellow-400" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

