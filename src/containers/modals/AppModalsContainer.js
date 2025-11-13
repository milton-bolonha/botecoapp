"use client";
import { useBarContext } from "@/context/BarContext";
import { AppModals } from "@/components/modals/AppModals";
import { TableModalContainer } from "./TableModalContainer";

export function AppModalsContainer() {
  const { modal, setModal } = useBarContext();

  const handleClose = () => {
    setModal(null);
  };

  const renderModal = (modalData) => {
    switch (modalData.type) {
      case "table":
        return (
          <TableModalContainer
            tableId={modalData.tableId}
            onClose={handleClose}
          />
        );
      default:
        return null;
    }
  };

  return (
    <AppModals
      modal={modal}
      onClose={handleClose}
      renderModal={renderModal}
    />
  );
}

