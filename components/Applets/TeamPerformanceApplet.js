"use client";
import React, { useContext } from "react";
import { Star } from "lucide-react";
import { BarContext } from "../../context/BarContext";

export function TeamPerformanceApplet() {
  const { teamPerformance } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {teamPerformance
        .sort((a, b) => b.sales - a.sales)
        .map((membro) => (
          <div
            key={membro.id}
            className="flex items-center justify-between p-3 bg-slate-700 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{membro.avatar}</span>
              <div>
                <p className="font-medium text-white">{membro.nome}</p>
                <p className="text-sm text-gray-400">
                  <Star className="w-3 h-3 inline -mt-1 mr-1 text-yellow-400 fill-yellow-400" />{" "}
                  {membro.rating}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-green-400">
                {membro.sales.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </p>
            </div>
          </div>
        ))}
    </div>
  );
}



