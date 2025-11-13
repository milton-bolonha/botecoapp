"use client";
import { useBarContext } from "@/context/BarContext";
import { BillApplet } from "@/components/applets/BillApplet";

export function BillAppletContainer() {
  const { tables } = useBarContext();
  
  // Encontra a mesa do cliente (por enquanto usa mesa 4 como exemplo)
  const myBill = tables.find((t) => t.id === 4) || tables[0];
  const total = myBill?.items?.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  ) || 0;
  
  const handlePayTotal = () => {
    // Lógica de pagamento
    console.log("Pagar total:", total);
  };
  
  const handleSplitBill = () => {
    // Lógica de dividir conta
    console.log("Dividir conta");
  };
  
  return (
    <BillApplet
      bill={myBill}
      total={total}
      onPayTotal={handlePayTotal}
      onSplitBill={handleSplitBill}
    />
  );
}

