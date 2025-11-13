"use client";
import React from "react";

export function KpiCard({ title, value, subValue, icon: Icon }) {
  return (
    <div className="bg-slate-700 p-3 rounded-lg">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-gray-400">{title}</span>
        <Icon className="w-4 h-4 text-gray-500" />
      </div>
      <p className="text-xl font-bold text-white">{value}</p>
      {subValue && <p className="text-xs text-gray-400">{subValue}</p>}
    </div>
  );
}



