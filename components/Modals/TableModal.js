"use client";
import React, { useContext } from "react";
import { X } from "lucide-react";
import { BarContext } from "../../context/BarContext";

export function TableModal({ tableId, onClose }) {
  const { tables, updateTableStatus } = useContext(BarContext);
  const table = tables.find((t) => t.id === tableId);
  if (!table) return null;

  const total = table.items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const isOccupied = table.status !== "livre";

  return (
    <div className="bg-slate-800 rounded-2xl w-full max-w-md p-6 shadow-xl border border-slate-700 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Mesa {table.id}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="mb-4">
        <span className="text-sm text-gray-400">Status</span>
        <select
          value={table.status}
          onChange={(e) => updateTableStatus(table.id, e.target.value)}
          className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white font-medium mt-1 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="livre">Livre</option>
          <option value="ocupada">Ocupada</option>
          <option value="pedindo">Pedindo</option>
          <option value="pagando">Pagando</option>
        </select>
      </div>

      {isOccupied && (
        <>
          <h3 className="text-lg font-semibold text-cyan-400 mb-2">
            Conta da Mesa
          </h3>
          <div
            className="space-y-2 max-h-48 overflow-y-auto mb-3"
            style={{ scrollbarWidth: "thin" }}
          >
            {table.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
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
            {table.items.length === 0 && (
              <p className="text-gray-500 text-center py-4">
                Nenhum item lançado.
              </p>
            )}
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
        </>
      )}

      <div className="mt-6 flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition-colors hover:bg-slate-600"
        >
          Fechar
        </button>
        <button className="flex-1 bg-cyan-600 text-white px-4 py-3 rounded-lg font-medium transition-colors hover:bg-cyan-500">
          {isOccupied ? "Adicionar Item" : "Ocupar Mesa"}
        </button>
      </div>
    </div>
  );
}


