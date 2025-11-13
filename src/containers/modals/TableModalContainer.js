"use client";
import { useBarContext } from "@/context/BarContext";
import { TableModal } from "@/components/modals/TableModal";

export function TableModalContainer({ tableId, onClose }) {
  const { tables, updateTableStatus } = useBarContext();
  const table = tables.find((t) => t.id === tableId);

  const handleUpdateStatus = (id, status) => {
    updateTableStatus(id, status);
  };

  const handleAddItem = (id) => {
    console.log("Adicionar item à mesa:", id);
  };

  return (
    <TableModal
      table={table}
      onClose={onClose}
      onUpdateStatus={handleUpdateStatus}
      onAddItem={handleAddItem}
    />
  );
}

