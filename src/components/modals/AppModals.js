"use client";
import { TableModal } from "./TableModal";

export function AppModals({ modal, onClose, renderModal }) {
  if (!modal) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 flex items-center justify-center p-4">
      {renderModal ? renderModal(modal) : null}
    </div>
  );
}

