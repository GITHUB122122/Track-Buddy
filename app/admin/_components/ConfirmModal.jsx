"use client";

import { TriangleAlert } from "lucide-react";
import Modal from "@/app/admin/_components/Modal";
import AdminButton from "@/app/admin/_components/AdminButton";

/**
 * Confirmation dialog for every destructive action. Focus starts on Cancel, and nothing happens
 * until Confirm is pressed. Pass `itemName` to name exactly what will be removed.
 */
export default function ConfirmModal({ open, onClose, onConfirm, title = "Delete item?", itemName, message, confirmLabel = "Confirm Delete" }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <AdminButton variant="secondary" onClick={onClose} data-autofocus>
            Cancel
          </AdminButton>
          <AdminButton variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </AdminButton>
        </>
      }
    >
      <div className="flex gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#B42318]/10 text-[#B42318]">
          <TriangleAlert aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="text-sm leading-relaxed text-[#0F2A24]/70">
          {itemName && (
            <p>
              Are you sure you want to delete <strong className="font-semibold text-[#0F2A24]">{itemName}</strong>?
            </p>
          )}
          <p className={itemName ? "mt-1.5" : ""}>{message ?? "This cannot be undone in this session."}</p>
        </div>
      </div>
    </Modal>
  );
}
