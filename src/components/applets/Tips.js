"use client";
import { Heart } from "lucide-react";
import { formatCurrency, formatRelativeDate } from "@/lib/utils";

export function Tips({ tips = [], onTip }) {
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="w-6 h-6 text-red-400" />
        <h3 className="text-lg font-semibold text-cyan-400">Gorjetas</h3>
      </div>
      
      {onTip && (
        <div className="bg-slate-700 p-4 rounded-lg mb-4">
          <p className="text-gray-300 mb-3">Deixar gorjeta para:</p>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Valor (R$)"
              className="flex-1 bg-slate-800 rounded-lg px-4 py-2 text-white placeholder-gray-500"
            />
            <button
              onClick={() => onTip({ amount: 10 })}
              className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-500"
            >
              Enviar
            </button>
          </div>
        </div>
      )}

      {tips.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-400">Histórico</h4>
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="flex justify-between items-center bg-slate-700 p-3 rounded-lg"
            >
              <div>
                <p className="text-white font-medium">{tip.to || tip.from}</p>
                {tip.message && (
                  <p className="text-sm text-gray-400">{tip.message}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-green-400 font-bold">
                  {formatCurrency(tip.amount)}
                </p>
                {tip.date && (
                  <p className="text-xs text-gray-500">
                    {formatRelativeDate(tip.date)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

