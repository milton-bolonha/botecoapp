"use client";
import { Music } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export function CoverCharge({ coverCharge, onPay }) {
  if (!coverCharge || !coverCharge.enabled) {
    return (
      <div className="text-gray-400 text-center py-4">
        Couvert não está ativo no momento.
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <Music className="w-8 h-8 text-purple-400" />
        <h3 className="text-lg font-semibold text-cyan-400">
          Couvert Artístico
        </h3>
      </div>
      <div className="bg-slate-700 p-4 rounded-lg">
        <p className="text-gray-300 mb-2">{coverCharge.description}</p>
        <p className="text-2xl font-bold text-white mb-4">
          {formatCurrency(coverCharge.amount)}
        </p>
        <button
          onClick={onPay}
          className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-purple-500"
        >
          Pagar Couvert
        </button>
      </div>
    </div>
  );
}

