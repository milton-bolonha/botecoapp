"use client";
import React, { useContext } from "react";
import { CheckCircle, TrendingDown, TrendingUp } from "lucide-react";
import { BarContext } from "../../context/BarContext";

export function GoalsApplet() {
  const { goals } = useContext(BarContext);

  const getGoalColor = (current, target) => {
    const progress = target > current ? current / target : target / current;
    if (progress >= 0.9) return "text-green-400";
    if (progress >= 0.7) return "text-yellow-400";
    return "text-red-400";
  };

  const getIcon = (current, target) => {
    if (current === target)
      return <CheckCircle className="w-4 h-4 text-green-400" />;
    return current > target ? (
      <TrendingDown className="w-4 h-4 text-red-400" />
    ) : (
      <TrendingUp className="w-4 h-4 text-green-400" />
    );
  };

  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {goals.map((goal) => (
        <div key={goal.id} className="p-3 bg-slate-700 rounded-lg">
          <p className="text-sm text-white mb-2">{goal.text}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span
                className={`text-xl font-bold ${getGoalColor(
                  goal.current,
                  goal.target
                )}`}
              >
                {goal.unit === "BRL"
                  ? goal.current.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })
                  : goal.current}
              </span>
              <span className="text-xs text-gray-400">
                /{" "}
                {goal.unit === "BRL"
                  ? goal.target.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })
                  : goal.target}
              </span>
            </div>
            {getIcon(goal.current, goal.target)}
          </div>
        </div>
      ))}
    </div>
  );
}



