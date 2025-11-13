"use client";
import React, { useContext } from "react";
import { BarContext } from "../../context/BarContext";

export function TableGridApplet({ onTableClick }) {
  const { tables } = useContext(BarContext);
  const getStatusColor = (status) => {
    switch (status) {
      case "livre":
        return "bg-green-500 hover:bg-green-400";
      case "ocupada":
        return "bg-blue-500 hover:bg-blue-400";
      case "pedindo":
        return "bg-yellow-500 hover:bg-yellow-400";
      case "pagando":
        return "bg-red-500 hover:bg-red-400";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="grid grid-cols-3 gap-3 animate-fade-in">
      {tables.map((table) => (
        <button
          key={table.id}
          onClick={() => onTableClick(table.id)}
          className={`p-4 rounded-lg text-white font-bold text-lg transition-colors ${getStatusColor(
            table.status
          )}`}
        >
          {table.id}
        </button>
      ))}
    </div>
  );
}



