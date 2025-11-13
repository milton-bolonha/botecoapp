"use client";
import { useContext } from "react";
import { useBarContext } from "@/context/BarContext";
import { MenuApplet } from "@/components/applets/MenuApplet";
import { useRoleView } from "@/hooks/useRoleView";

export function MenuAppletContainer() {
  const { menuItems, role } = useBarContext();
  const { currentView } = useRoleView(role, "self");
  
  // Lógica de filtragem baseada na view
  const filteredItems = menuItems.filter(item => {
    // Por enquanto retorna todos, mas pode filtrar baseado na view
    return true;
  });
  
  const handleItemClick = (itemId) => {
    // Lógica de clique - pode adicionar ao pedido, etc
    console.log("Item clicado:", itemId);
  };
  
  return (
    <MenuApplet 
      items={filteredItems}
      onItemClick={handleItemClick}
    />
  );
}

