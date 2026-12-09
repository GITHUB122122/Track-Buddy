"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CircleCheck, Info } from "lucide-react";
import { createSeed } from "@/app/admin/_data/seed";

// Shared, in-memory admin state for every admin page. It lives in the admin layout, so changes
// made on one page show up on the dashboard and every other page until the tab is refreshed or
// closed. NOTHING IS PERSISTED and the public website is not affected.
//
// Backend hand-over: keep this API (create, update, remove, move, saveSettings) and make each
// action call the future authenticated API (see _lib/access.js), updating state from the response.

const AdminStoreContext = createContext(null);
const now = () => new Date().toISOString();
let counter = 0;
const newId = (collection) => `${collection}-${Date.now().toString(36)}${(counter++).toString(36)}`;

export function AdminStoreProvider({ children }) {
  const [data, setData] = useState(createSeed);
  const [toast, setToast] = useState(null);

  const actions = useMemo(() => {
    const setCollection = (collection, fn) => setData((d) => ({ ...d, [collection]: fn(d[collection]) }));
    return {
      /** Adds an item (at the top, or at the end for manually ordered lists) and returns its new id. */
      create(collection, item, { atEnd = false } = {}) {
        const id = newId(collection);
        const stamp = now();
        const record = { publicPath: null, sample: null, ...item, id, createdAt: stamp, updatedAt: stamp };
        setCollection(collection, (list) => (atEnd ? [...list, record] : [record, ...list]));
        return id;
      },
      update(collection, id, patch) {
        setCollection(collection, (list) => list.map((it) => (it.id === id ? { ...it, ...patch, id, updatedAt: now() } : it)));
      },
      remove(collection, id) {
        setCollection(collection, (list) => list.filter((it) => it.id !== id));
      },
      /** Moves an item one place up (-1) or down (+1), for manually ordered lists. */
      move(collection, id, direction) {
        setCollection(collection, (list) => {
          const from = list.findIndex((it) => it.id === id);
          const to = from + direction;
          if (from < 0 || to < 0 || to >= list.length) return list;
          const next = [...list];
          [next[from], next[to]] = [next[to], next[from]];
          return next;
        });
      },
      saveSettings(settings) {
        setData((d) => ({ ...d, settings }));
      },
      notify(text, tone = "success") {
        setToast({ text, tone, key: Date.now() });
      },
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(timer);
  }, [toast]);

  const value = useMemo(() => ({ data, ...actions }), [data, actions]);

  return (
    <AdminStoreContext.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 left-4 z-[90] flex justify-end sm:left-auto">
        {toast && (
          <p
            key={toast.key}
            role="status"
            className="pointer-events-auto flex max-w-md animate-[admin-rise_0.25s_ease-out] items-start gap-2.5 rounded-xl bg-[#0F2A24] px-4 py-3 text-sm text-white shadow-[0_20px_40px_-15px_rgba(15,42,36,0.6)]"
          >
            {toast.tone === "success" ? (
              <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B441]" />
            ) : (
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B441]" />
            )}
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

/** The time an item last changed: local edits first, then its own date fields. */
export const activityOf = (item) => item.updatedAt ?? item.createdAt ?? item.receivedAt ?? item.publicationDate ?? item.date ?? null;

/** Latest first by real timestamps; items without one keep their original order, after dated items. */
export function sortLatest(items) {
  return items
    .map((item, index) => ({ item, index, at: activityOf(item) || null }))
    .sort((a, b) => (a.at && b.at ? b.at.localeCompare(a.at) : a.at ? -1 : b.at ? 1 : a.index - b.index))
    .map((x) => x.item);
}

/** Text added to every confirmation so nobody mistakes local changes for saved ones. */
export const TEMPORARY_NOTE = "Temporary change: kept until this tab is refreshed, not saved to a database, and not shown on the public website.";
