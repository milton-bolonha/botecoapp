"use client";
import React, { useContext } from "react";
import { BarContext } from "../../context/BarContext";

export function MenuApplet() {
  const { menuItems } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {menuItems.map((item) => (
        <div key={item.id} className="flex justify-between items-center">
          <div>
            <span className="font-medium text-white">{item.name}</span>
            {item.stock < 10 && (
              <span className="ml-2 text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                Estoque Baixo!
              </span>
            )}
          </div>
          <span className="text-gray-300">
            {item.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
        </div>
      ))}
    </div>
  );
}



