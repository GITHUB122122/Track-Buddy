"use client";

import { useState } from "react";
import { Loader2, TriangleAlert } from "lucide-react";
import Modal from "@/app/admin/_components/Modal";
import AdminButton from "@/app/admin/_components/AdminButton";

/**
 * Confirmation dialog for every destructive action. Focus starts on Cancel, and nothing happens
 * until Confirm is pressed. Pass `itemName` to name exactly what will be removed. `onConfirm` may be
 * async: the buttons are disabled until it settles, and the dialog stays open if it fails.
 */
export default function ConfirmModal({ open, onClose, onConfirm, title = "Delete item?", itemName, message, confirmLabel = "Confirm Delete" }) {
  const [busy, setBusy] = useState(false);
  const confirm = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
    }
  };
  return (
    <Modal
      open={open}
      onClose={busy ? () => {} : onClose}
      title={title}
      size="sm"
      footer={
        <>
          <AdminButton variant="secondary" onClick={onClose} disabled={busy} data-autofocus>
            Cancel
          </AdminButton>
          <AdminButton variant="danger" onClick={confirm} disabled={busy} aria-busy={busy}>
            {busy && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
            {busy ? "Deleting" : confirmLabel}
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
          <p className={itemName ? "mt-1.5" : ""}>{message ?? "This cannot be undone."}</p>
        </div>
      </div>
    </Modal>
  );
}
