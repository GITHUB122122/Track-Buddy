"use client";

import { useMemo } from "react";
import ContentEditor from "@/app/admin/_components/editor/ContentEditor";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";
import { SITE_PAGES, sitePageEditor } from "@/lib/content/sitePages";

/** Admin Pages & Policies editor for one page, saved to /api/admin/pages/<key>. */
export default function SitePageEditor({ pageKey, initial, saved }) {
  const { notify } = useAdminStore();
  const page = SITE_PAGES[pageKey];
  const schema = useMemo(() => sitePageEditor(pageKey), [pageKey]);

  // Returns the saved values, { fieldErrors } for validation messages, or null on failure.
  const onSave = async (values) => {
    const { status: _status, ...body } = values;
    try {
      const response = await fetch(`/api/admin/pages/${pageKey}`, {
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
      notify(`${page.label} updated. The changes are live on the website now.`);
      return result.page;
    } catch {
      notify("We could not reach the server. Check your connection and try again.", "error");
      return null;
    }
  };

  return (
    <ContentEditor
      schema={schema}
      title={page.label}
      backHref="/admin/pages"
      backLabel="Back to Pages & Policies"
      publishLabel="Publish changes"
      // Header & Footer previews the recognitions and affiliations band, including the sample logos.
      previewType={pageKey === "header-footer" ? "affiliations" : undefined}
      singular="page"
      initial={initial}
      savedStatus={saved ? "Published" : null}
      onSave={onSave}
      draftable={false}
    />
  );
}
