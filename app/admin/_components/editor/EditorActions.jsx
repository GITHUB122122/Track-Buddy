"use client";

import Link from "next/link";
import { ChevronLeft, Eye, Info, Loader2, Save, Send } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";

const statusStyles = {
  new: "bg-[#0F2A24]/6 text-[#0F2A24]/65",
  dirty: "bg-[#F2B441]/20 text-[#8a5a00]",
  draft: "bg-[#2F7A55]/12 text-[#2F7A55]",
  ready: "bg-[#2F7A55] text-white",
};

/**
 * Title bar for full-page editors (sticky from md): back link, status and the Save Draft, Preview
 * and Publish buttons. Saving only updates the local admin session until a backend exists, and the
 * bar says so.
 */
export default function EditorActions({ title, backHref, backLabel, status, onBack, onSaveDraft, onPreview, onPublish, publishLabel, saving = null }) {
  return (
    <div className="relative z-30 -mx-4 -mt-6 md:sticky md:top-16 mb-6 border-b border-[#0F2A24]/8 bg-[#F4F6F3]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <Link
            href={backHref}
            onClick={onBack}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2A24]/55 transition-colors hover:text-[#2F7A55]"
          >
            <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
            {backLabel}
          </Link>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="font-display text-xl font-bold tracking-tight text-[#0F2A24] sm:text-2xl">{title}</h1>
            <span role="status" className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyles[status.tone]}`}>
              {status.label}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 lg:items-end">
          <div className="flex flex-wrap gap-2">
            {onSaveDraft && (
              <AdminButton variant="secondary" onClick={onSaveDraft} disabled={!!saving} aria-busy={saving === "Draft"}>
                {saving === "Draft" ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Save aria-hidden="true" className="h-4 w-4" />}
                {saving === "Draft" ? "Saving" : "Save Draft"}
              </AdminButton>
            )}
            {onPreview && (
              <AdminButton variant="secondary" onClick={onPreview}>
                <Eye aria-hidden="true" className="h-4 w-4" />
                Preview
              </AdminButton>
            )}
            <AdminButton variant="accent" onClick={onPublish} disabled={!!saving} aria-busy={saving === "Published"}>
              {saving === "Published" ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Send aria-hidden="true" className="h-4 w-4" />}
              {saving === "Published" ? "Publishing" : publishLabel}
            </AdminButton>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-[#0F2A24]/55">
            <Info aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            {onSaveDraft ? "Drafts stay private. Publishing updates the website immediately." : "Publishing updates the website immediately."}
          </p>
        </div>
      </div>
    </div>
  );
}
