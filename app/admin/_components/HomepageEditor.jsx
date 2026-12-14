"use client";

import { useMemo } from "react";
import ContentEditor from "@/app/admin/_components/editor/ContentEditor";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";
import { homepageEditor } from "@/lib/content/homepage";

const published = (items = [], title) =>
  items.filter((it) => it.status === "Published" && it.slug).map((it) => ({ value: it.slug, label: it[title] || it.slug }));

/** Admin Homepage page: the shared content editor, saved to /api/admin/homepage. */
export default function HomepageEditor({ initial }) {
  const { data, notify } = useAdminStore();
  const schema = useMemo(
    () => homepageEditor({ treks: published(data.treks, "name"), destinations: published(data.destinations, "name"), blogs: published(data.blogs, "title") }),
    [data.treks, data.destinations, data.blogs]
  );

  // Returns the saved values, { fieldErrors } for validation messages, or null on failure.
  const onSave = async (values) => {
    const { status: _status, ...body } = values;
    try {
      const response = await fetch("/api/admin/homepage", {
        method: "PUT",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        notify(response.status === 401 ? "Your admin session has ended. Sign in again (your changes are still on this page)." : result.message ?? "Something went wrong. Please try again.", "error");
        return result.fieldErrors && Object.keys(result.fieldErrors).length ? { fieldErrors: result.fieldErrors } : null;
      }
      notify("Homepage updated. The changes are live on the website now.");
      return result.homepage;
    } catch {
      notify("We could not reach the server. Check your connection and try again.", "error");
      return null;
    }
  };

  return (
    <ContentEditor
      schema={schema}
      title="Homepage"
      backHref="/admin"
      backLabel="Back to Dashboard"
      publishLabel="Publish Homepage"
      singular="homepage"
      initial={initial}
      savedStatus="Published"
      onSave={onSave}
      draftable={false}
    />
  );
}
