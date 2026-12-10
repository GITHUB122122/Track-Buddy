"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Eye, Mail, Phone, StickyNote, Trash2 } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import ConfirmModal from "@/app/admin/_components/ConfirmModal";
import Modal from "@/app/admin/_components/Modal";
import StatusBadge from "@/app/admin/_components/StatusBadge";
import ManagementList from "@/app/admin/_components/table/ManagementList";
import RowActions from "@/app/admin/_components/table/RowActions";
import { SampleChip } from "@/app/admin/_components/table/DataTable";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";
import { formatDate } from "@/app/admin/_components/format";

import { enquiryStatuses } from "@/app/admin/_data/formSchemas";

export { enquiryStatuses };
const enquiryTypes = ["Trek", "Group trip", "Build My Trip", "Gift card", "Partnership", "General"];

// Email delivery (lib/email/enquiryNotifications.js): one record per recipient.
const EMAIL_REASONS = {
  NOT_CONFIGURED: "email is not configured on this server",
  TURNED_OFF: "turned off in Settings",
  NO_ADMIN_EMAIL: "no admin email address configured",
  INVALID_RECIPIENT: "invalid email address",
  ETIMEDOUT: "the mail server could not be reached",
  ECONNECTION: "the mail server could not be reached",
  ESOCKET: "the mail server could not be reached",
  EDNS: "the mail server could not be reached",
  EAUTH: "the mail account login was rejected",
};
const reasonOf = (code = "") => EMAIL_REASONS[code.split(" ")[0]] ?? `error ${code}`;

/** One label for the list: Sent, Sending, Failed, Not sent, Partly sent or Not recorded (older enquiries). */
export function emailSummary(enquiry) {
  const records = [enquiry.emailDelivery?.admin, enquiry.emailDelivery?.customer].filter(Boolean);
  if (!records.length) return "Not recorded";
  const statuses = records.map((r) => r.status);
  if (statuses.includes("failed")) return "Failed";
  if (statuses.some((s) => s === "pending" || s === "sending")) return "Sending";
  if (statuses.every((s) => s === "sent")) return "Sent";
  if (statuses.every((s) => s === "skipped")) return "Not sent";
  return "Partly sent";
}

function deliveryText(record) {
  if (!record) return "Not recorded";
  const when = record.at ? ` on ${formatDate(String(record.at).slice(0, 10))} at ${new Date(record.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}` : "";
  if (record.status === "sent") return `Sent${when}`;
  if (record.status === "failed") return `Failed${when}: ${reasonOf(record.error)}. The enquiry is saved.`;
  if (record.status === "skipped") return `Not sent: ${reasonOf(record.error)}`;
  return "Sending";
}

/** Newest first by the date received (status changes and notes do not reorder the inbox). */
export const sortByReceived = (list) => [...list].sort((a, b) => (b.receivedAt ?? "").localeCompare(a.receivedAt ?? ""));

const dateTime = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export function EnquirerCell({ enquiry }) {
  return (
    <div className="min-w-[170px]">
      <p className="flex flex-wrap items-center gap-x-2 font-semibold text-[#0F2A24]">
        <span className="line-clamp-1">{enquiry.name}</span>
        {enquiry.sample && <SampleChip label={enquiry.sample} />}
      </p>
      <p className="line-clamp-1 text-xs text-[#0F2A24]/55">{enquiry.email}</p>
    </div>
  );
}

/** Full enquiry with status control and internal notes. */
function EnquiryDetails({ enquiry, onClose, onDelete }) {
  const { update, notify } = useAdminStore();
  const [note, setNote] = useState("");
  const uid = useId();

  const [saving, setSaving] = useState(false);

  const save = async (patch, message) => {
    setSaving(true);
    try {
      await update("enquiries", enquiry.id, patch);
      notify(message);
      return true;
    } catch (err) {
      notify(err.message, "error");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    const text = note.trim();
    if (!text || saving) return;
    if (await save({ notes: [...enquiry.notes, { id: `${Date.now()}`, text, at: new Date().toISOString() }] }, "Note added.")) setNote("");
  };

  const row = (label, value) =>
    value ? (
      <div className="grid grid-cols-[120px_1fr] gap-3 py-2 text-sm">
        <dt className="text-[#0F2A24]/55">{label}</dt>
        <dd className="font-medium text-[#0F2A24]">{value}</dd>
      </div>
    ) : null;

  return (
    <Modal
      open
      onClose={onClose}
      title={enquiry.subject || "Enquiry"}
      description={`From ${enquiry.name}, received ${formatDate(enquiry.receivedAt?.slice(0, 10))}`}
      size="lg"
      footer={
        <>
          <AdminButton variant="danger" onClick={onDelete} className="mr-auto">
            <Trash2 aria-hidden="true" className="h-4 w-4" />
            Delete
          </AdminButton>
          <AdminButton variant="secondary" onClick={onClose} data-autofocus>
            Close
          </AdminButton>
        </>
      }
    >
      {enquiry.sample && (
        <p className="mb-4 rounded-lg bg-[#F2B441]/15 px-3 py-2 text-xs text-[#8A5D00]">Demo enquiry for testing the inbox. The website forms do not store enquiries yet.</p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor={`${uid}-status`} className="text-sm font-semibold text-[#0F2A24]">
          Status
        </label>
        <select
          id={`${uid}-status`}
          value={enquiry.status}
          disabled={saving}
          onChange={(e) => save({ status: e.target.value }, `Status changed to ${e.target.value}.`)}
          className="h-9 rounded-lg border border-[#0F2A24]/15 bg-white px-3 text-sm text-[#0F2A24] outline-none focus:border-[#2F7A55] focus:ring-4 focus:ring-[#2F7A55]/15"
        >
          {enquiryStatuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <div className="ml-auto flex gap-2">
          <AdminButton variant="secondary" href={`mailto:${enquiry.email}`}>
            <Mail aria-hidden="true" className="h-4 w-4" />
            Email
          </AdminButton>
          {enquiry.phone && (
            <AdminButton variant="secondary" href={`tel:${enquiry.phone.replace(/\s+/g, "")}`}>
              <Phone aria-hidden="true" className="h-4 w-4" />
              Call
            </AdminButton>
          )}
        </div>
      </div>

      <dl className="mt-4 divide-y divide-[#0F2A24]/6 border-y border-[#0F2A24]/8">
        {row("Name", enquiry.name)}
        {row("Email", enquiry.email)}
        {row("Phone", enquiry.phone)}
        {row("Type", enquiry.type)}
        {row("Travelers", enquiry.travelers)}
        {row("Received", formatDate(enquiry.receivedAt?.slice(0, 10)))}
        {row("Team email", deliveryText(enquiry.emailDelivery?.admin))}
        {row("Customer email", deliveryText(enquiry.emailDelivery?.customer))}
      </dl>

      <h3 className="mt-5 text-sm font-semibold text-[#0F2A24]">Message</h3>
      <p className="mt-1.5 rounded-lg bg-[#F7F9F6] p-3 text-sm leading-relaxed whitespace-pre-line text-[#0F2A24]/80">{enquiry.message}</p>

      <h3 className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#0F2A24]">
        <StickyNote aria-hidden="true" className="h-4 w-4 text-[#2F7A55]" />
        Internal notes
        <span className="text-xs font-normal text-[#0F2A24]/45">Visible to admins only</span>
      </h3>
      {enquiry.notes.length > 0 ? (
        <ol className="mt-2 space-y-2">
          {enquiry.notes.map((n) => (
            <li key={n.id} className="rounded-lg border border-[#0F2A24]/8 p-3 text-sm">
              <p className="whitespace-pre-line text-[#0F2A24]/80">{n.text}</p>
              <p className="mt-1 text-xs text-[#0F2A24]/45">{dateTime.format(new Date(n.at))}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-1.5 text-sm text-[#0F2A24]/50">No notes yet.</p>
      )}
      <form onSubmit={addNote} className="mt-3">
        <label htmlFor={`${uid}-note`} className="sr-only">
          New internal note
        </label>
        <textarea
          id={`${uid}-note`}
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note, e.g. called back, sent itinerary"
          className="block w-full resize-y rounded-lg border border-[#0F2A24]/15 bg-white px-3 py-2 text-sm text-[#0F2A24] outline-none placeholder:text-[#0F2A24]/35 focus:border-[#2F7A55] focus:ring-4 focus:ring-[#2F7A55]/15"
        />
        <AdminButton type="submit" variant="primary" className="mt-2" disabled={!note.trim()}>
          Add note
        </AdminButton>
      </form>
    </Modal>
  );
}

/** Enquiry inbox: view details, change status, add internal notes and delete. */
export default function EnquiriesManager() {
  const { data, remove, notify } = useAdminStore();
  const [openId, setOpenId] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const items = useMemo(() => sortByReceived(data.enquiries), [data.enquiries]);
  const open = data.enquiries.find((e) => e.id === openId);

  // The dashboard links here with ?open=<id>.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("open");
    if (id) setOpenId(id);
  }, []);

  const columns = [
    { key: "name", label: "From", render: (e) => <EnquirerCell enquiry={e} /> },
    {
      key: "subject",
      label: "Enquiry",
      render: (e) => (
        <div className="min-w-[180px]">
          <p className="line-clamp-1 font-medium text-[#0F2A24]">{e.subject}</p>
          <p className="line-clamp-1 text-xs text-[#0F2A24]/55">{e.message}</p>
        </div>
      ),
    },
    { key: "type", label: "Type", hideBelow: "md" },
    { key: "travelers", label: "Travelers", hideBelow: "xl", render: (e) => e.travelers || <span className="text-[#0F2A24]/40">Not given</span> },
    { key: "receivedAt", label: "Received", hideBelow: "lg", render: (e) => <span className="whitespace-nowrap">{formatDate(e.receivedAt?.slice(0, 10))}</span> },
    { key: "status", label: "Status", render: (e) => <StatusBadge status={e.status} /> },
    { key: "email", label: "Email", hideBelow: "md", render: (e) => <StatusBadge status={emailSummary(e)} /> },
  ];

  return (
    <>
      <ManagementList
        title="Enquiries"
        description="Messages from trip enquiries, Build My Trip, gift cards and partnerships."
        noun="enquiries"
        items={items}
        searchKeys={["name", "email", "subject", "message"]}
        filters={[
          { key: "status", label: "All statuses", options: enquiryStatuses },
          { key: "type", label: "All types", options: enquiryTypes },
        ]}
        columns={columns}
        empty="No enquiries yet."
        actions={(e) => (
          <RowActions
            actions={[
              { label: `View enquiry from ${e.name}`, icon: Eye, onClick: () => setOpenId(e.id) },
              { label: `Delete enquiry from ${e.name}`, icon: Trash2, tone: "danger", onClick: () => setPendingDelete(e) },
            ]}
          />
        )}
        note="Enquiries from the Contact page, Build My Trip and the partnership form. Customer details are private to admins."
      />

      {open && (
        <EnquiryDetails
          key={open.id}
          enquiry={open}
          onClose={() => setOpenId(null)}
          onDelete={() => {
            setPendingDelete(open);
            setOpenId(null);
          }}
        />
      )}

      <ConfirmModal
        open={!!pendingDelete}
        title="Delete enquiry?"
        itemName={pendingDelete && `the enquiry from ${pendingDelete.name}`}
        message="Its message and internal notes are permanently deleted."
        onClose={() => setPendingDelete(null)}
        onConfirm={async () => {
          try {
            await remove("enquiries", pendingDelete.id);
            notify(`Enquiry from ${pendingDelete.name} deleted.`);
            setPendingDelete(null);
          } catch (err) {
            notify(err.message, "error");
          }
        }}
      />
    </>
  );
}
