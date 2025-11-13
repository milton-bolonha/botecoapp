"use client";
import { useBarContext } from "@/context/BarContext";
import { TableGridApplet } from "@/components/applets/TableGridApplet";

export function TableGridAppletContainer() {
  const { tables, setModal } = useBarContext();
  
  const handleTableClick = (tableId) => {
    setModal({ type: "table", tableId });
  };
  
  return (
    <TableGridApplet
      tables={tables}
      onTableClick={handleTableClick}
    />
  );
}

