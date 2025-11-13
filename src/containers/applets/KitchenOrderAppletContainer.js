"use client";
import { useBarContext } from "@/context/BarContext";
import { KitchenOrderApplet } from "@/components/applets/KitchenOrderApplet";

export function KitchenOrderAppletContainer() {
  const { kitchenOrders, updateOrderStatus } = useBarContext();
  
  return (
    <KitchenOrderApplet
      orders={kitchenOrders}
      onUpdateStatus={updateOrderStatus}
    />
  );
}

