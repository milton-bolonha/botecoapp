"use client";
import React from "react";
import { MOCK_DATA } from "../../config/mockData";

export function BillApplet() {
  const myBill = MOCK_DATA.tables.find((t) => t.id === 4);
  const total = myBill.items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="space-y-3 animate-fade-in">
      <h3 className="text-lg font-semibold text-cyan-400">
        Sua Conta (Mesa 4)
      </h3>
      <div
        className="space-y-2 max-h-48 overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}
      >
        {myBill.items.map((item) => (
          <div key={item.id} className="flex justify-between items-center">
            <div>
              <span className="font-medium text-white">{item.name}</span>
              <span className="text-sm text-gray-400"> (x{item.qty})</span>
            </div>
            <span className="text-gray-300">
              {(item.price * item.qty).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-600 pt-3 flex justify-between items-center">
        <span className="text-xl font-bold text-white">Total</span>
        <span className="text-xl font-bold text-cyan-400">
          {total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </span>
      </div>
      <div className="flex gap-3 pt-2">
        <button className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-cyan-500">
          Pagar Total
        </button>
        <button className="flex-1 bg-slate-700 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-slate-600">
          Dividir Conta
        </button>
      </div>
    </div>
  );
}



