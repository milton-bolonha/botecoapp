"use client";
import { useBarContext } from "@/context/BarContext";
import { StockApplet } from "@/components/applets/StockApplet";

export function StockAppletContainer({ category }) {
  const { menuItems } = useBarContext();
  
  return <StockApplet items={menuItems} category={category} />;
}

