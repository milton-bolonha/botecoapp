"use client";
import React, { useContext } from "react";
import { BarContext } from "../../context/BarContext";

export function KitchenTimersApplet() {
  const { kitchenTimers } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {kitchenTimers.map((item) => (
        <div
          key={item.orderId}
          className="flex justify-between items-center bg-slate-700 p-3 rounded-lg"
        >
          <span className="text-sm text-white">{item.item}</span>
          <span className="text-lg font-bold text-amber-400">{item.time}</span>
        </div>
      ))}
    </div>
  );
}



