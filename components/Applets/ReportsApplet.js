"use client";
import React, { useContext } from "react";
import { Download } from "lucide-react";
import { BarContext } from "../../context/BarContext";

export function ReportsApplet() {
  const { reports } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {reports.map((report) => (
        <button
          key={report.id}
          className="w-full text-left flex items-center justify-between p-3 bg-slate-700 rounded-lg transition-colors hover:bg-slate-600"
        >
          <div>
            <p className="font-medium text-white">{report.name}</p>
            <p className="text-sm text-gray-400">{report.date}</p>
          </div>
          <Download className="w-5 h-5 text-cyan-400" />
        </button>
      ))}
    </div>
  );
}



