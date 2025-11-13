"use client";
import { formatCurrency } from "@/lib/utils";

export function BillApplet({ bill, total, onPayTotal, onSplitBill }) {
  if (!bill || !bill.items || bill.items.length === 0) {
    return (
      <div className="space-y-3 animate-fade-in">
        <p className="text-gray-400 text-center py-4">Nenhum item na conta.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-fade-in">
      <h3 className="text-lg font-semibold text-cyan-400">
        Sua Conta {bill.tableId ? `(Mesa ${bill.tableId})` : ""}
      </h3>
      <div
        className="space-y-2 max-h-48 overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}
      >
        {bill.items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center">
            <div>
              <span className="font-medium text-white">{item.name}</span>
              <span className="text-sm text-gray-400"> (x{item.qty})</span>
            </div>
            <span className="text-gray-300">
              {formatCurrency(item.price * item.qty)}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-600 pt-3 flex justify-between items-center">
        <span className="text-xl font-bold text-white">Total</span>
        <span className="text-xl font-bold text-cyan-400">
          {formatCurrency(total)}
        </span>
      </div>
      <div className="flex gap-3 pt-2">
        <button 
          onClick={onPayTotal}
          className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-cyan-500"
        >
          Pagar Total
        </button>
        <button 
          onClick={onSplitBill}
          className="flex-1 bg-slate-700 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-slate-600"
        >
          Dividir Conta
        </button>
      </div>
    </div>
  );
}

