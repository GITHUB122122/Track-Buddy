"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { fitUpload } from "@/app/admin/_lib/fitUpload";

// Shared admin state for every admin page, backed by MongoDB. The panel layout loads the data on the
// server (after the admin session check) and passes it in; every action calls the authenticated
// admin API and updates this state from the server's response, so pages always show saved data.
// Actions throw an AdminApiError on failure; callers show the message and keep the user's input.

const AdminStoreContext = createContext(null);

export class AdminApiError extends Error {
  constructor(message, { status = 0, fieldErrors = {}, code } = {}) {
    super(message);
    this.name = "AdminApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.code = code;
  }
}

export async function api(path, { method = "GET", body, form } = {}) {
  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: form ?? (body !== undefined ? JSON.stringify(body) : undefined),
    });
  } catch {
    throw new AdminApiError("We could not reach the server. Check your connection and try again.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      response.status === 401 ? "Your admin session has ended. Sign in again (your unsaved changes are still on this page)." : data.message ?? "Something went wrong. Please try again.";
    throw new AdminApiError(message, { status: response.status, fieldErrors: data.fieldErrors, code: data.code });
  }
  return data;
}

const contentPath = (collection, id = "") => `/api/admin/content/${collection}${id ? `/${encodeURIComponent(id)}` : ""}`;

export function AdminStoreProvider({ initialData, children }) {
  const [data, setData] = useState(initialData);
  const [toast, setToast] = useState(null);

  const actions = useMemo(() => {
    const setCollection = (collection, fn) => setData((d) => ({ ...d, [collection]: fn(d[collection] ?? []) }));
    const replace = (collection, item) => setCollection(collection, (list) => list.map((it) => (it.id === item.id ? item : it)));
    return {
      /** Creates an item; new items appear first (or last for manually ordered lists). Returns the saved item. */
      async create(collection, item, { atEnd = false } = {}) {
        const { item: saved } = await api(contentPath(collection), { method: "POST", body: item });
        setCollection(collection, (list) => (atEnd ? [...list, saved] : [saved, ...list]));
        return saved;
      },
      /** Saves changes (only the fields given). Returns the saved item. */
      async update(collection, id, patch) {
        const { item: saved } = await api(contentPath(collection, id), { method: "PATCH", body: patch });
        replace(collection, saved);
        return saved;
      },
      async remove(collection, id) {
        await api(contentPath(collection, id), { method: "DELETE" });
        setCollection(collection, (list) => list.filter((it) => it.id !== id));
      },
      /** Moves an item one place up (-1) or down (+1) in a manually ordered list. */
      async move(collection, id, direction) {
        const { items } = await api(`${contentPath(collection, id)}/move`, { method: "POST", body: { direction } });
        setCollection(collection, () => items);
      },
      async saveSettings(settings) {
        const { settings: saved } = await api("/api/admin/settings", { method: "PUT", body: settings });
        setData((d) => ({ ...d, settings: saved }));
        return saved;
      },
      /** Uploads image files to the media library, one request each (host body size limit). Returns { items, errors }. */
      async uploadMedia(files) {
        const items = [];
        const failures = [];
        for (const file of files) {
          try {
            const form = new FormData();
            form.append("file", await fitUpload(file));
            items.push(...(await api("/api/admin/media", { method: "POST", form })).items);
          } catch (error) {
            failures.push({ file, error });
          }
        }
        if (!items.length && failures.length) throw failures[0].error;
        setCollection("media", (list) => [...items, ...list]);
        return { items, errors: failures.map(({ file, error }) => `${file.name}: ${error.message}`) };
      },
      async updateMedia(id, patch) {
        const { item } = await api(`/api/admin/media/${encodeURIComponent(id)}`, { method: "PATCH", body: patch });
        replace("media", item);
        return item;
      },
      async replaceMedia(id, file) {
        const form = new FormData();
        form.append("file", await fitUpload(file));
        const { item } = await api(`/api/admin/media/${encodeURIComponent(id)}`, { method: "PUT", form });
        replace("media", { ...item, version: Date.now() });
        return item;
      },
      async removeMedia(id) {
        await api(`/api/admin/media/${encodeURIComponent(id)}`, { method: "DELETE" });
        setCollection("media", (list) => list.filter((it) => it.id !== id));
      },
      notify(text, tone = "success") {
        setToast({ text, tone, key: Date.now() });
      },
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toast.tone === "error" ? 9000 : 6000);
    return () => clearTimeout(timer);
  }, [toast]);

  const value = useMemo(() => ({ data, ...actions }), [data, actions]);
  const Icon = toast?.tone === "error" ? CircleAlert : toast?.tone === "success" ? CircleCheck : Info;

  return (
    <AdminStoreContext.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 left-4 z-[90] flex justify-end sm:left-auto">
        {toast && (
          <p
            key={toast.key}
            role={toast.tone === "error" ? "alert" : "status"}
            className={`pointer-events-auto flex max-w-md animate-[admin-rise_0.25s_ease-out] items-start gap-2.5 rounded-xl px-4 py-3 text-sm text-white shadow-[0_20px_40px_-15px_rgba(15,42,36,0.6)] ${
              toast.tone === "error" ? "bg-[#8F1D14]" : "bg-[#0F2A24]"
            }`}
          >
            <Icon aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${toast.tone === "error" ? "text-white" : "text-[#F2B441]"}`} />
            <span>{toast.text}</span>
          </p>
        )}
      </div>
    </AdminStoreContext.Provider>
  );
}

export function useAdminStore() {
  const store = useContext(AdminStoreContext);
  if (!store) throw new Error("useAdminStore must be used inside AdminStoreProvider (the admin layout).");
  return store;
}

/** The time an item last changed. */
export const activityOf = (item) => item.updatedAt ?? item.createdAt ?? item.receivedAt ?? item.publicationDate ?? item.date ?? null;

/** Latest first by real timestamps; items without one keep their original order, after dated items. */
export function sortLatest(items) {
  return items
    .map((item, index) => ({ item, index, at: activityOf(item) || null }))
    .sort((a, b) => (a.at && b.at ? b.at.localeCompare(a.at) : a.at ? -1 : b.at ? 1 : a.index - b.index))
    .map((x) => x.item);
}
