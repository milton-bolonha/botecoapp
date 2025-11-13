"use client";
import { useBarContext } from "@/context/BarContext";
import { DashboardApplet } from "@/components/applets/DashboardApplet";

export function DashboardAppletContainer() {
  const { tables, kitchenOrders, menuItems } = useBarContext();

  const totalSales = tables.reduce((acc, table) => {
    return (
      acc +
      (table.items || []).reduce((itemAcc, item) => itemAcc + item.price * item.qty, 0)
    );
  }, 0);

  const occupiedTables = tables.filter((t) => t.status !== "livre").length;
  const pendingOrders = kitchenOrders.filter(
    (o) => o.status === "pendente"
  ).length;

  const topItem = tables
    .flatMap((t) => t.items || [])
    .reduce((acc, item) => {
      acc[item.name] = (acc[item.name] || 0) + item.qty;
      return acc;
    }, {});
  const topSelling = Object.entries(topItem).sort((a, b) => b[1] - a[1])[0];

  const lowStockItems = menuItems.filter((item) => item.stock < 10);

  return (
    <DashboardApplet
      totalSales={totalSales}
      occupiedTables={occupiedTables}
      totalTables={tables.length}
      pendingOrders={pendingOrders}
      topSellingItem={topSelling ? { name: topSelling[0], quantity: topSelling[1] } : null}
      lowStockItems={lowStockItems}
    />
  );
}

