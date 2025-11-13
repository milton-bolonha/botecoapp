"use client";
import React, { useContext } from "react";
import { BarContext } from "../../context/BarContext";
import { TableModal } from "./TableModal";

export function AppModals() {
  const { modal, setModal } = useContext(BarContext);

  const renderModal = () => {
    if (!modal) return null;
    switch (modal.type) {
      case "table":
        return (
          <TableModal tableId={modal.tableId} onClose={() => setModal(null)} />
        );
      default:
        return null;
    }
  };

  if (!modal) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 flex items-center justify-center p-4">
      {renderModal()}
    </div>
  );
}



