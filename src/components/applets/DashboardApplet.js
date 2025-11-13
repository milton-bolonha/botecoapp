"use client";
import { DollarSign, Users, AlertCircle, Award } from "lucide-react";
import { KpiCard } from "@/components/shared/KpiCard";
import { formatCurrency } from "@/lib/utils";

export function DashboardApplet({ 
  totalSales, 
  occupiedTables, 
  totalTables, 
  pendingOrders, 
  topSellingItem, 
  lowStockItems = [] 
}) {
  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <KpiCard
          title="Faturamento Total"
          value={formatCurrency(totalSales)}
          icon={DollarSign}
        />
        <KpiCard
          title="Mesas Ocupadas"
          value={`${occupiedTables} / ${totalTables}`}
          icon={Users}
        />
        <KpiCard
          title="Pedidos Pendentes"
          value={pendingOrders}
          icon={AlertCircle}
        />
        <KpiCard
          title="Item Mais Vendido"
          value={topSellingItem?.name || "N/A"}
          subValue={topSellingItem ? `${topSellingItem.quantity} un` : undefined}
          icon={Award}
        />
      </div>

      {lowStockItems.length > 0 && (
        <>
          <h3 className="text-lg font-semibold text-cyan-400 mb-2">
            Estoque Baixo
          </h3>
          <div
            className="space-y-2 max-h-32 overflow-y-auto"
            style={{ scrollbarWidth: "thin" }}
          >
            {lowStockItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-slate-700 p-2 rounded-lg"
              >
                <span className="text-sm text-white">{item.name}</span>
                <span className="text-sm font-bold text-red-400">
                  {item.stock} un
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

