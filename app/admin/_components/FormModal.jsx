"use client";

import { useId, useState } from "react";
import { Loader2 } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import AdminForm from "@/app/admin/_components/AdminForm";
import Modal from "@/app/admin/_components/Modal";

/**
 * Modal with a config-driven AdminForm; used by every Add and Edit dialog. Prefills from
 * `initialValues`. `onSubmit` may be async; while it runs the buttons are disabled. It may return
 * { fieldErrors } to show server validation messages next to the fields.
 */
export default function FormModal({ open, onClose, title, description, fields, initialValues, submitLabel = "Save", onSubmit }) {
  const formId = useId();
  const [busy, setBusy] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const submit = async (values) => {
    if (busy) return;
    setBusy(true);
    setServerErrors({});
    try {
      const result = await onSubmit(values);
      if (result?.fieldErrors) setServerErrors(result.fieldErrors);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Modal
      open={open}
      onClose={busy ? () => {} : onClose}
      title={title}
      description={description}
      size="lg"
      footer={
        <>
          <AdminButton variant="secondary" onClick={onClose} disabled={busy}>
            Cancel
          </AdminButton>
          <AdminButton type="submit" form={formId} disabled={busy} aria-busy={busy}>
            {busy && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
            {busy ? "Saving" : submitLabel}
          </AdminButton>
        </>
      }
    >
      <AdminForm key={open ? "open" : "closed"} formId={formId} fields={fields} initialValues={initialValues} onSubmit={submit} serverErrors={serverErrors} />
    </Modal>
  );
}
