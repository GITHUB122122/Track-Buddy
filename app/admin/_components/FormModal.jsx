"use client";

import { useId } from "react";
import AdminButton from "@/app/admin/_components/AdminButton";
import AdminForm from "@/app/admin/_components/AdminForm";
import Modal from "@/app/admin/_components/Modal";

/** Modal with a config-driven AdminForm; used by every Add and Edit dialog. Prefills from `initialValues`. */
export default function FormModal({ open, onClose, title, description, fields, initialValues, submitLabel = "Save", onSubmit }) {
  const formId = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      size="lg"
      footer={
        <>
          <AdminButton variant="secondary" onClick={onClose}>
            Cancel
          </AdminButton>
          <AdminButton type="submit" form={formId}>
            {submitLabel}
          </AdminButton>
        </>
      }
    >
      <AdminForm formId={formId} fields={fields} initialValues={initialValues} onSubmit={onSubmit} />
    </Modal>
  );
}
