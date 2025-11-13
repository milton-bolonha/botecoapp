"use client";
import { formatCurrency } from "@/lib/utils";

export function MenuApplet({ items = [], onItemClick }) {
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {items.length === 0 ? (
        <p className="text-gray-400 text-center py-4">Nenhum item disponível.</p>
      ) : (
        items.map((item) => (
          <div 
            key={item.id} 
            className="flex justify-between items-center cursor-pointer hover:bg-slate-700/50 p-2 rounded transition-colors"
            onClick={() => onItemClick?.(item.id)}
          >
            <div>
              <span className="font-medium text-white">{item.name}</span>
              {item.stock < 10 && (
                <span className="ml-2 text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                  Estoque Baixo!
                </span>
              )}
            </div>
            <span className="text-gray-300">
              {formatCurrency(item.price)}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

