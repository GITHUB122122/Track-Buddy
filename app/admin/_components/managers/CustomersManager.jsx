"use client";

import { useCallback, useEffect, useState } from "react";
import { Ban, Eye, Loader2, MailCheck, RefreshCw, UserCheck } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import Modal from "@/app/admin/_components/Modal";
import StatusBadge from "@/app/admin/_components/StatusBadge";
import ManagementList from "@/app/admin/_components/table/ManagementList";
import RowActions from "@/app/admin/_components/table/RowActions";
import { Rating } from "@/app/admin/_components/managers/ReviewsManager";
import { api, useAdminStore } from "@/app/admin/_lib/AdminStore";

// Customer accounts (role "user" only), loaded from /api/admin/customers when the page opens. Admin
// accounts never appear here. Disabling an account signs the customer out everywhere at once.

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const formatWhen = (value) => (value ? dateFormat.format(new Date(value)) : "Never");

function CustomerCell({ customer }) {
  return (
    <div className="flex min-w-[200px] items-center gap-3">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0F2A24] text-xs font-bold text-[#F2B441]">
        {customer.name
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()}
      </span>
      <div className="min-w-0">
        <p className="line-clamp-1 font-semibold text-[#0F2A24]">{customer.name}</p>
        <p className="line-clamp-1 text-xs text-[#0F2A24]/55">{customer.email}</p>
      </div>
    </div>
  );
}

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-medium text-[#0F2A24]/55">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold break-words text-[#0F2A24]">{children}</dd>
    </div>
  );
}

function CustomerDetails({ id, onClose, onChanged }) {
  const { notify } = useAdminStore();
  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setCustomer(null);
    setError("");
    api(`/api/admin/customers/${encodeURIComponent(id)}`)
      .then((data) => active && setCustomer(data.customer))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, [id]);

  const verify = async () => {
    setBusy(true);
    try {
      const { item } = await api(`/api/admin/customers/${encodeURIComponent(id)}`, { method: "PATCH", body: { verifyEmail: true } });
      setCustomer((c) => ({ ...c, ...item }));
      onChanged(item);
      notify(`${item.name}'s email is now marked as verified.`);
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={!!id} onClose={onClose} title={customer?.name ?? "Customer details"} description={customer?.email} size="lg">
      {error && <p className="rounded-lg bg-[#B42318]/8 px-4 py-3 text-sm text-[#B42318]">{error}</p>}
      {!customer && !error && (
        <p className="flex items-center gap-2 py-8 text-sm text-[#0F2A24]/60">
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          Loading customer
        </p>
      )}
      {customer && (
        <div className="space-y-6">
          <dl className="grid gap-4 sm:grid-cols-3">
            <Detail label="Account status">
              <StatusBadge status={customer.status} />
            </Detail>
            <Detail label="Email">
              <StatusBadge status={customer.verified} />
            </Detail>
            <Detail label="Phone">{customer.phone || "Not given"}</Detail>
            <Detail label="Joined">{formatWhen(customer.createdAt)}</Detail>
            <Detail label="Last sign in">{formatWhen(customer.lastLoginAt)}</Detail>
            <Detail label="Signed in on">{customer.activeSessions === 1 ? "1 device" : `${customer.activeSessions} devices`}</Detail>
          </dl>

          {customer.verified === "Unverified" && (
            <div className="flex flex-col gap-3 rounded-xl border border-[#F2B441]/50 bg-[#F2B441]/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#0F2A24]/75">
                This customer has not confirmed their email. If emails cannot be delivered, you can confirm it by hand once you have checked the address with them.
              </p>
              <AdminButton variant="secondary" onClick={verify} disabled={busy}>
                <MailCheck aria-hidden="true" className="h-4 w-4" />
                Mark as verified
              </AdminButton>
            </div>
          )}

          <section aria-labelledby="customer-enquiries">
            <h3 id="customer-enquiries" className="text-sm font-semibold text-[#0F2A24]">
              Enquiries <span className="font-normal text-[#0F2A24]/55">({customer.enquiries.length})</span>
            </h3>
            {customer.enquiries.length ? (
              <ul className="mt-2 divide-y divide-[#0F2A24]/8 rounded-xl border border-[#0F2A24]/8">
                {customer.enquiries.map((e) => (
                  <li key={e.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                    <span className="min-w-0">
                      <span className="font-semibold text-[#0F2A24]">{e.type}</span>
                      {e.subject && <span className="text-[#0F2A24]/60">, {e.subject}</span>}
                      <span className="block text-xs text-[#0F2A24]/50">{formatWhen(e.receivedAt)}</span>
                    </span>
                    <StatusBadge status={e.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-[#0F2A24]/55">No enquiries from this email address.</p>
            )}
          </section>

          <section aria-labelledby="customer-reviews">
            <h3 id="customer-reviews" className="text-sm font-semibold text-[#0F2A24]">
              Reviews <span className="font-normal text-[#0F2A24]/55">({customer.reviews.length})</span>
            </h3>
            {customer.reviews.length ? (
              <ul className="mt-2 divide-y divide-[#0F2A24]/8 rounded-xl border border-[#0F2A24]/8">
                {customer.reviews.map((r) => (
                  <li key={r.id} className="px-4 py-2.5 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-3">
                        <Rating value={r.rating} />
                        <span className="text-[#0F2A24]/60">{r.trip || "General"}</span>
                      </span>
                      <StatusBadge status={r.status} />
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#0F2A24]/65">{r.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-[#0F2A24]/55">No reviews submitted. Approve or reject reviews under Reviews.</p>
            )}
          </section>
        </div>
      )}
    </Modal>
  );
}

/** Customers: search, filter, view details, enable or disable accounts. */
export default function CustomersManager() {
  const { notify } = useAdminStore();
  const [items, setItems] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [viewing, setViewing] = useState(null);
  const [pendingStatus, setPendingStatus] = useState(null); // { customer, status }
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoadError("");
    try {
      setItems((await api("/api/admin/customers")).items);
    } catch (err) {
      setLoadError(err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const replace = (item) => setItems((list) => list.map((c) => (c.id === item.id ? item : c)));

  const changeStatus = async () => {
    const { customer, status } = pendingStatus;
    setSaving(true);
    try {
      const { item } = await api(`/api/admin/customers/${encodeURIComponent(customer.id)}`, { method: "PATCH", body: { status } });
      replace(item);
      notify(status === "Disabled" ? `${item.name}'s account is disabled and signed out.` : `${item.name}'s account is active again.`);
      setPendingStatus(null);
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  if (!items) {
    return (
      <div className="rounded-xl border border-[#0F2A24]/8 bg-white p-8 text-sm text-[#0F2A24]/60">
        {loadError ? (
          <div className="flex flex-col items-start gap-3">
            <p className="text-[#B42318]">{loadError}</p>
            <AdminButton variant="secondary" onClick={load}>
              <RefreshCw aria-hidden="true" className="h-4 w-4" />
              Try again
            </AdminButton>
          </div>
        ) : (
          <p className="flex items-center gap-2">
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            Loading customers
          </p>
        )}
      </div>
    );
  }

  const columns = [
    { key: "name", label: "Customer", render: (c) => <CustomerCell customer={c} /> },
    { key: "verified", label: "Email", hideBelow: "md", render: (c) => <StatusBadge status={c.verified} /> },
    { key: "status", label: "Status", render: (c) => <StatusBadge status={c.status} /> },
    { key: "createdAt", label: "Joined", hideBelow: "lg", render: (c) => <span className="text-xs whitespace-nowrap">{formatWhen(c.createdAt)}</span> },
    { key: "lastLoginAt", label: "Last sign in", hideBelow: "xl", render: (c) => <span className="text-xs whitespace-nowrap">{formatWhen(c.lastLoginAt)}</span> },
  ];

  const disabling = pendingStatus?.status === "Disabled";

  return (
    <>
      <ManagementList
        title="Customers"
        description="Customer accounts created on the website. Admin accounts are managed separately."
        noun="customers"
        items={items}
        searchKeys={["name", "email", "phone"]}
        filters={[
          { key: "status", label: "All statuses", options: ["Active", "Disabled"] },
          { key: "verified", label: "All emails", options: ["Verified", "Unverified"] },
        ]}
        columns={columns}
        empty="No customer accounts yet."
        note="Disabling an account signs the customer out on every device and stops them signing in until it is enabled again."
        actions={(c) => (
          <RowActions
            actions={[
              { label: `View details for ${c.name}`, icon: Eye, onClick: () => setViewing(c.id) },
              c.status === "Disabled"
                ? { label: `Enable account for ${c.name}`, icon: UserCheck, tone: "success", onClick: () => setPendingStatus({ customer: c, status: "Active" }) }
                : { label: `Disable account for ${c.name}`, icon: Ban, tone: "danger", onClick: () => setPendingStatus({ customer: c, status: "Disabled" }) },
            ]}
          />
        )}
      />

      <CustomerDetails id={viewing} onClose={() => setViewing(null)} onChanged={replace} />

      <Modal
        open={!!pendingStatus}
        onClose={saving ? () => {} : () => setPendingStatus(null)}
        title={disabling ? "Disable this account?" : "Enable this account?"}
        size="sm"
        footer={
          <>
            <AdminButton variant="secondary" onClick={() => setPendingStatus(null)} disabled={saving} data-autofocus>
              Cancel
            </AdminButton>
            <AdminButton variant={disabling ? "danger" : "primary"} onClick={changeStatus} disabled={saving} aria-busy={saving}>
              {saving && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
              {saving ? "Saving" : disabling ? "Disable account" : "Enable account"}
            </AdminButton>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-[#0F2A24]/75">
          {disabling ? (
            <>
              <strong className="text-[#0F2A24]">{pendingStatus?.customer.name}</strong> will be signed out on every device and cannot sign in until the account is enabled again. Their reviews
              and enquiries are kept.
            </>
          ) : (
            <>
              <strong className="text-[#0F2A24]">{pendingStatus?.customer.name}</strong> will be able to sign in again.
            </>
          )}
        </p>
      </Modal>
    </>
  );
}
