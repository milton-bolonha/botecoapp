"use client";
import React, { useContext } from "react";
import { DollarSign, Users, AlertCircle, Award } from "lucide-react";
import { BarContext } from "../../context/BarContext";
import { KpiCard } from "./KpiCard";

export function DashboardApplet() {
  const { tables, kitchenOrders, menuItems } = useContext(BarContext);

  const totalSales = tables.reduce((acc, table) => {
    return (
      acc +
      table.items.reduce((itemAcc, item) => itemAcc + item.price * item.qty, 0)
    );
  }, 0);

  const occupiedTables = tables.filter((t) => t.status !== "livre").length;
  const pendingOrders = kitchenOrders.filter(
    (o) => o.status === "pendente"
  ).length;

  const topItem = tables
    .flatMap((t) => t.items)
    .reduce((acc, item) => {
      acc[item.name] = (acc[item.name] || 0) + item.qty;
      return acc;
    }, {});
  const topSelling = Object.entries(topItem).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <KpiCard
          title="Faturamento Total"
          value={totalSales.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
          icon={DollarSign}
        />
        <KpiCard
          title="Mesas Ocupadas"
          value={`${occupiedTables} / ${tables.length}`}
          icon={Users}
        />
        <KpiCard
          title="Pedidos Pendentes"
          value={pendingOrders}
          icon={AlertCircle}
        />
        <KpiCard
          title="Item Mais Vendido"
          value={topSelling ? topSelling[0] : "N/A"}
          subValue={`${topSelling ? topSelling[1] : 0} un`}
          icon={Award}
        />
      </div>

      <h3 className="text-lg font-semibold text-cyan-400 mb-2">
        Estoque Baixo
      </h3>
      <div
        className="space-y-2 max-h-32 overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}
      >
        {menuItems
          .filter((item) => item.stock < 10)
          .map((item) => (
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
    </div>
  );
}



