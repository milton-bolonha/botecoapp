"use client";
import React, { useContext } from "react";
import { BarContext } from "../../context/BarContext";

export function WaiterCallApplet() {
  const { waiterCalls } = useContext(BarContext);
  return (
    <div className="space-y-3 animate-fade-in">
      {waiterCalls.length === 0 && (
        <p className="text-gray-400">Nenhum chamado no momento.</p>
      )}
      {waiterCalls.map((call) => (
        <div
          key={call.id}
          className="flex justify-between items-center bg-slate-700 p-3 rounded-lg"
        >
          <div>
            <span className="font-medium text-white">Mesa {call.table}</span>
            <span className="text-sm text-gray-400 ml-2">({call.time})</span>
          </div>
          <button className="bg-amber-500 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors hover:bg-amber-400">
            Atender
          </button>
        </div>
      ))}
    </div>
  );
}



