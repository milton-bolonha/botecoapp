"use client";
import { useBarContext } from "@/context/BarContext";
import { WaiterCallApplet } from "@/components/applets/WaiterCallApplet";

export function WaiterCallAppletContainer() {
  const { waiterCalls } = useBarContext();
  
  const handleAttend = (callId) => {
    console.log("Atender chamado:", callId);
  };
  
  return <WaiterCallApplet calls={waiterCalls} onAttend={handleAttend} />;
}

