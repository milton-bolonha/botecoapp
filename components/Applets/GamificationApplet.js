"use client";
import React, { useContext } from "react";
import { Circle, CheckCircle } from "lucide-react";
import { BarContext } from "../../context/BarContext";

export function GamificationApplet() {
  const { waiterPerformance, completeMission } = useContext(BarContext);
  const { xp, level, xpToNextLevel, dailyMissions } = waiterPerformance;
  const xpProgress = ((xp % xpToNextLevel) / xpToNextLevel) * 100;

  return (
    <div className="animate-fade-in text-white">
      <div className="bg-slate-800 rounded-lg p-4 mb-4 border border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-lg">Nível {level}</span>
          <span className="text-sm text-amber-400 font-medium">{xp} XP</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-amber-500 h-2.5 rounded-full"
            style={{ width: `${xpProgress}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-400 text-right mt-1">
          {xpToNextLevel - (xp % xpToNextLevel)} XP para o próximo nível
        </p>
      </div>

      <h3 className="text-lg font-semibold text-amber-400 mb-2">
        Missões Diárias
      </h3>
      <div className="space-y-3">
        {dailyMissions.map((task) => (
          <div
            key={task.id}
            className={`flex items-center justify-between p-3 rounded-lg ${
              task.completed
                ? "bg-green-800/50 border border-green-700"
                : "bg-slate-700"
            }`}
          >
            <div className="flex items-center">
              <div className="mr-3">
                {task.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-500" />
                )}
              </div>
              <span
                className={`text-sm ${
                  task.completed ? "text-gray-400 line-through" : "text-white"
                }`}
              >
                {task.text}
              </span>
            </div>
            {!task.completed && (
              <button
                onClick={() => completeMission(task.id)}
                className="text-xs bg-amber-600 text-white px-2 py-1 rounded-full font-medium hover:bg-amber-500"
              >
                +{task.xp} XP
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


