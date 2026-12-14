"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import ConfirmModal from "@/app/admin/_components/ConfirmModal";
import StatusBadge from "@/app/admin/_components/StatusBadge";
import ManagementList from "@/app/admin/_components/table/ManagementList";
import RowActions from "@/app/admin/_components/table/RowActions";
import { TitleCell } from "@/app/admin/_components/table/DataTable";
import { usePreview, viewAction } from "@/app/admin/_components/content/usePreview";
import { activityOf, sortLatest, useAdminStore } from "@/app/admin/_lib/AdminStore";
import { contentTypes, labelOf } from "@/app/admin/_data/contentTypes";
import { formatDate } from "@/app/admin/_components/format";
import { usedValues } from "@/app/admin/_components/editor/editorUtils";
import { htmlToText } from "@/lib/content/richText";

/** Date of the last change. */
export function UpdatedCell({ item }) {
  const at = activityOf(item);
  return at ? <span className="whitespace-nowrap">{formatDate(at.slice(0, 10))}</span> : <span className="text-xs text-[#0F2A24]/40">Site content</span>;
}

/** Management table for a page-based content type (treks, destinations, blogs). */
export default function ContentListPage({ typeKey }) {
  const type = contentTypes[typeKey];
  const { data, remove, notify } = useAdminStore();
  const { open: openPreview, node: previewNode } = usePreview();
  const [pendingDelete, setPendingDelete] = useState(null);
  const items = useMemo(() => sortLatest(data[type.collection]), [data, type.collection]);
  const label = labelOf(type);
  const titleOf = (item) => item[type.titleKey] || `Untitled ${type.singular}`;

  const columns = [
    {
      key: type.titleKey,
      label,
      render: (item) => (
        <TitleCell image={item[type.imageKey]} title={titleOf(item)} description={htmlToText(item[type.descriptionKey] ?? "")} chip={item.sample} />
      ),
    },
    { key: type.categoryKey, label: type.categoryLabel, hideBelow: "md", render: (item) => item[type.categoryKey] || <span className="text-[#0F2A24]/40">Not set</span> },
    ...type.extraColumns,
    { key: "status", label: "Status", render: (item) => <StatusBadge status={item.status} /> },
    { key: "updated", label: "Updated", hideBelow: "xl", render: (item) => <UpdatedCell item={item} /> },
  ];

  return (
    <>
      <ManagementList
        title={type.title}
        description={type.description}
        noun={`${type.singular}s`}
        items={items}
        searchKeys={type.searchKeys}
        filters={type.filters.map((f) => (f.includeUsed ? { ...f, options: usedValues(f.options, items, f.key) } : f))}
        columns={columns}
        empty={`No ${type.singular}s yet. Add the first one.`}
        primaryAction={
          <AdminButton href={`${type.basePath}/new`} variant="accent" className="px-4 shadow-sm">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Add New {label}
          </AdminButton>
        }
        actions={(item) => (
          <RowActions
            actions={[
              viewAction(item, { previewType: type.previewType, title: titleOf(item), openPreview }),
              { label: `Edit ${titleOf(item)}`, icon: Pencil, href: `${type.basePath}/${item.id}/edit` },
              { label: `Delete ${titleOf(item)}`, icon: Trash2, tone: "danger", onClick: () => setPendingDelete(item) },
            ]}
          />
        )}
      />

      <ConfirmModal
        open={!!pendingDelete}
        title={`Delete ${type.singular}?`}
        itemName={pendingDelete && titleOf(pendingDelete)}
        message="It is permanently deleted and removed from the website. Images stay in the media library."
        onClose={() => setPendingDelete(null)}
        onConfirm={async () => {
          try {
            await remove(type.collection, pendingDelete.id);
            notify(`${titleOf(pendingDelete)} deleted.`);
            setPendingDelete(null);
          } catch (err) {
            notify(err.message, "error");
          }
        }}
      />
      {previewNode}
    </>
  );
}
