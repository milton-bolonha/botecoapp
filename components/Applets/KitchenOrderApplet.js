"use client";
import React, { useContext } from "react";
import { BarContext } from "../../context/BarContext";

export function KitchenOrderApplet() {
  const { kitchenOrders, updateOrderStatus } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-72 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {kitchenOrders.map((order) => (
        <div key={order.id} className="bg-slate-700 p-3 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-white">Mesa {order.table}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs text-white ${
                order.status === "pendente" ? "bg-red-500" : "bg-yellow-500"
              }`}
            >
              {order.status}
            </span>
          </div>
          <div className="space-y-1 mb-3">
            {order.items.map((item, idx) => (
              <p key={idx} className="text-sm text-gray-300">
                <strong>{item.qty}x</strong> {item.name}
              </p>
            ))}
          </div>
          {order.status === "pendente" && (
            <button
              onClick={() => updateOrderStatus(order.id, "preparando")}
              className="w-full bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors hover:bg-yellow-500"
            >
              Iniciar Preparo
            </button>
          )}
          {order.status === "preparando" && (
            <button
              onClick={() => updateOrderStatus(order.id, "pronto")}
              className="w-full bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors hover:bg-green-500"
            >
              Marcar como Pronto
            </button>
          )}
        </div>
      ))}
    </div>
  );
}



