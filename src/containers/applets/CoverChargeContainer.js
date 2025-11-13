"use client";
import { useBarContext } from "@/context/BarContext";
import { CoverCharge } from "@/components/applets/CoverCharge";

export function CoverChargeContainer() {
  const { coverCharge } = useBarContext();
  
  const handlePay = () => {
    // Lógica de pagamento do couvert
    console.log("Pagar couvert:", coverCharge?.amount);
  };
  
  return <CoverCharge coverCharge={coverCharge} onPay={handlePay} />;
}

