"use client";

import { useMemo, useState } from "react";
import { CircleCheck, CircleX, Pencil, Plus, Star, Trash2 } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import ConfirmModal from "@/app/admin/_components/ConfirmModal";
import FormModal from "@/app/admin/_components/FormModal";
import StatusBadge from "@/app/admin/_components/StatusBadge";
import ManagementList from "@/app/admin/_components/table/ManagementList";
import RowActions from "@/app/admin/_components/table/RowActions";
import { SampleChip } from "@/app/admin/_components/table/DataTable";
import { UpdatedCell } from "@/app/admin/_components/content/ContentListPage";
import { usePreview, viewAction } from "@/app/admin/_components/content/usePreview";
import { sortLatest, useAdminStore } from "@/app/admin/_lib/AdminStore";

import { reviewFields as fields, reviewStatuses } from "@/app/admin/_data/formSchemas";

export { reviewStatuses };

export function Rating({ value }) {
  if (!value) return <span className="text-xs text-[#0F2A24]/40">No rating</span>;
  return (
    <span className="inline-flex items-center gap-1 font-semibold text-[#0F2A24]" aria-label={`${value} out of 5`}>
      <Star aria-hidden="true" className="h-3.5 w-3.5 fill-[#F2B441] text-[#F2B441]" />
      {value}
    </span>
  );
}

export function ReviewerCell({ review }) {
  return (
    <div className="flex min-w-[180px] items-center gap-3">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0F2A24] text-xs font-bold text-[#F2B441]">
        {review.author
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()}
      </span>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2 font-semibold text-[#0F2A24]">
          <span className="line-clamp-1">{review.author}</span>
          {review.sample && <SampleChip label={review.sample} />}
          {review.customer && (
            <span title="Submitted by a signed in customer from their account" className="shrink-0 rounded-full bg-[#2F7A55]/10 px-1.5 py-px text-[10px] font-semibold tracking-wide text-[#2F7A55] uppercase">
              Customer
            </span>
          )}
        </p>
        {review.trip && <p className="line-clamp-1 text-xs text-[#0F2A24]/55">{review.trip}</p>}
      </div>
    </div>
  );
}

/** Reviews: add, edit, approve, reject, preview and delete. */
export default function ReviewsManager() {
  const { data, create, update, remove, notify } = useAdminStore();
  const { open: openPreview, node: previewNode } = usePreview();
  const [form, setForm] = useState(null); // { item? }
  const [pendingDelete, setPendingDelete] = useState(null);
  const items = useMemo(() => sortLatest(data.reviews), [data.reviews]);

  const setStatus = async (review, status) => {
    try {
      await update("reviews", review.id, { status });
      notify(`Review by ${review.author} ${status.toLowerCase()}.${status === "Approved" ? " It is shown on the website now." : ""}`);
    } catch (err) {
      notify(err.message, "error");
    }
  };

  const columns = [
    { key: "author", label: "Reviewer", render: (r) => <ReviewerCell review={r} /> },
    { key: "text", label: "Review", hideBelow: "md", render: (r) => <p className="line-clamp-2 max-w-[48ch] text-xs leading-relaxed">{r.text}</p> },
    { key: "rating", label: "Rating", render: (r) => <Rating value={r.rating} /> },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
    { key: "updated", label: "Updated", hideBelow: "xl", render: (r) => <UpdatedCell item={r} /> },
  ];

  return (
    <>
      <ManagementList
        title="Reviews"
        description="Moderate traveler reviews before they appear on the Reviews page."
        noun="reviews"
        items={items}
        searchKeys={["author", "trip", "text"]}
        filters={[
          { key: "status", label: "All statuses", options: reviewStatuses },
          { key: "rating", label: "All ratings", options: ["5", "4", "3", "2", "1"] },
        ]}
        columns={columns}
        empty="No reviews yet."
        primaryAction={
          <AdminButton variant="accent" onClick={() => setForm({})} className="px-4 shadow-sm">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Add New Review
          </AdminButton>
        }
        actions={(r) => (
          <RowActions
            actions={[
              viewAction(r, { previewType: "review", title: `review by ${r.author}`, openPreview }),
              { label: `Approve review by ${r.author}`, icon: CircleCheck, tone: "success", disabled: r.status === "Approved", onClick: () => setStatus(r, "Approved") },
              { label: `Reject review by ${r.author}`, icon: CircleX, tone: "danger", disabled: r.status === "Rejected", onClick: () => setStatus(r, "Rejected") },
              { label: `Edit review by ${r.author}`, icon: Pencil, onClick: () => setForm({ item: r }) },
              { label: `Delete review by ${r.author}`, icon: Trash2, tone: "danger", onClick: () => setPendingDelete(r) },
            ]}
          />
        )}
      />

      <FormModal
        open={!!form}
        onClose={() => setForm(null)}
        title={form?.item ? "Edit review" : "Add New Review"}
        fields={fields}
        initialValues={form?.item ?? { status: "Pending" }}
        submitLabel={form?.item ? "Save changes" : "Add review"}
        onSubmit={async (values) => {
          try {
            if (form.item) await update("reviews", form.item.id, values);
            else await create("reviews", values);
            notify(form.item ? "Review updated." : "Review added.");
            setForm(null);
          } catch (err) {
            notify(err.message, "error");
            return { fieldErrors: err.fieldErrors };
          }
        }}
      />

      <ConfirmModal
        open={!!pendingDelete}
        title="Delete review?"
        itemName={pendingDelete && `the review by ${pendingDelete.author}`}
        onClose={() => setPendingDelete(null)}
        message="It is permanently deleted and removed from the website."
        onConfirm={async () => {
          try {
            await remove("reviews", pendingDelete.id);
            notify(`Review by ${pendingDelete.author} deleted.`);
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
