"use client";
import { SendDrinkApplet } from "@/components/applets/SendDrinkApplet";

export function SendDrinkAppletContainer() {
  const handleSelectDrink = () => {
    console.log("Selecionar drink");
  };
  
  return <SendDrinkApplet onSelectDrink={handleSelectDrink} />;
}

