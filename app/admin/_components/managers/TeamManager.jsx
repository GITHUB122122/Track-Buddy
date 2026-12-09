"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import ConfirmModal from "@/app/admin/_components/ConfirmModal";
import FormModal from "@/app/admin/_components/FormModal";
import StatusBadge from "@/app/admin/_components/StatusBadge";
import ManagementList from "@/app/admin/_components/table/ManagementList";
import RowActions from "@/app/admin/_components/table/RowActions";
import { TitleCell } from "@/app/admin/_components/table/DataTable";
import { usePreview, viewAction } from "@/app/admin/_components/content/usePreview";
import { TEMPORARY_NOTE, useAdminStore } from "@/app/admin/_lib/AdminStore";

const fields = [
  { name: "name", label: "Full name", type: "text", required: true },
  { name: "designation", label: "Designation", type: "text", required: true, placeholder: "e.g. Senior Trek Leader" },
  { name: "experience", label: "Experience", type: "text", placeholder: "e.g. 6 years" },
  { name: "status", label: "Visibility", type: "select", options: ["Active", "Hidden"], required: true },
  { name: "biography", label: "Biography", type: "textarea", required: true },
  { name: "photo", label: "Photograph", type: "image", help: "A clear portrait, ideally 4:5. Use real photos of the person, shared with permission." },
];

/** Trek leader profiles in display order: add, edit, reorder, preview and delete. */
export default function TeamManager() {
  const { data, create, update, remove, move, notify } = useAdminStore();
  const { open: openPreview, node: previewNode } = usePreview();
  const [form, setForm] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const team = data.team;

  const columns = [
    {
      key: "order",
      label: "Order",
      render: (m) => <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-[#0F2A24]/6 text-xs font-semibold">{team.indexOf(m) + 1}</span>,
    },
    { key: "name", label: "Trek leader", render: (m) => <TitleCell image={m.photo} title={m.name} description={m.designation} chip={m.sample} round /> },
    { key: "experience", label: "Experience", hideBelow: "sm", render: (m) => m.experience || <span className="text-[#0F2A24]/40">Not set</span> },
    { key: "biography", label: "Biography", hideBelow: "lg", render: (m) => <p className="line-clamp-2 max-w-[44ch] text-xs leading-relaxed">{m.biography}</p> },
    { key: "status", label: "Status", render: (m) => <StatusBadge status={m.status} /> },
  ];

  return (
    <>
      <ManagementList
        title="Trek Leaders"
        description="Profiles shown on the Our Trek Leaders page, in this order."
        noun="profiles"
        items={team}
        searchKeys={["name", "designation", "biography"]}
        filters={[{ key: "status", label: "All statuses", options: ["Active", "Hidden"] }]}
        columns={columns}
        empty="No trek leader profiles yet."
        primaryAction={
          <AdminButton variant="accent" onClick={() => setForm({})} className="px-4 shadow-sm">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Add New Trek Leader
          </AdminButton>
        }
        actions={(m) => {
          const index = team.indexOf(m);
          return (
            <RowActions
              actions={[
                viewAction(m, { previewType: "team", title: m.name, openPreview }),
                { label: `Move ${m.name} up`, icon: ArrowUp, disabled: index === 0, onClick: () => move("team", m.id, -1) },
                { label: `Move ${m.name} down`, icon: ArrowDown, disabled: index === team.length - 1, onClick: () => move("team", m.id, 1) },
                { label: `Edit ${m.name}`, icon: Pencil, onClick: () => setForm({ item: m }) },
                { label: `Delete ${m.name}`, icon: Trash2, tone: "danger", onClick: () => setPendingDelete(m) },
              ]}
            />
          );
        }}
        note="New profiles are added at the end of the list. Changes are temporary until a database is connected and are not shown on the public website yet."
      />

      <FormModal
        open={!!form}
        onClose={() => setForm(null)}
        title={form?.item ? `Edit ${form.item.name}` : "Add New Trek Leader"}
        fields={fields}
        initialValues={form?.item ?? { status: "Active" }}
        submitLabel={form?.item ? "Save changes" : "Add trek leader"}
        onSubmit={(values) => {
          if (form.item) update("team", form.item.id, values);
          else create("team", values, { atEnd: true });
          notify(`${values.name} ${form.item ? "updated" : "added"}. ${TEMPORARY_NOTE}`);
          setForm(null);
        }}
      />

      <ConfirmModal
        open={!!pendingDelete}
        title="Delete trek leader?"
        itemName={pendingDelete?.name}
        message="The profile and its photograph are removed from the admin for this session."
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          remove("team", pendingDelete.id);
          notify(`${pendingDelete.name} deleted. ${TEMPORARY_NOTE}`);
          setPendingDelete(null);
        }}
      />
      {previewNode}
    </>
  );
}
