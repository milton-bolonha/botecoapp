"use client";
import React, { useContext } from "react";
import { BarContext } from "../../context/BarContext";

export function StockApplet({ category }) {
  const { menuItems } = useContext(BarContext);
  const items = category
    ? menuItems.filter((i) => i.category === category)
    : menuItems;

  const getStockColor = (stock) => {
    if (stock < 10) return "text-red-400";
    if (stock < 30) return "text-yellow-400";
    return "text-green-400";
  };

  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      <h3 className="text-lg font-semibold text-cyan-400 mb-2">
        {category === "cozinha" ? "Estoque da Cozinha" : "Estoque Geral"}
      </h3>
      {items.map((item) => (
        <div key={item.id} className="flex justify-between items-center">
          <span className="font-medium text-white">{item.name}</span>
          <span className={`font-bold ${getStockColor(item.stock)}`}>
            {item.stock} un
          </span>
        </div>
      ))}
    </div>
  );
}



