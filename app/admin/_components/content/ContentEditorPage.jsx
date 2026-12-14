"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SearchX } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import ContentEditor from "@/app/admin/_components/editor/ContentEditor";
import { initialValues, withItemSuggestions } from "@/app/admin/_components/editor/editorUtils";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";
import { contentTypes, labelOf } from "@/app/admin/_data/contentTypes";

/** Add (no id) or Edit (id) page for a page-based content type, saved to MongoDB through the admin API. */
export default function ContentEditorPage({ typeKey, id }) {
  const type = contentTypes[typeKey];
  const router = useRouter();
  const { data, create, update, notify } = useAdminStore();
  const item = id ? data[type.collection].find((it) => it.id === id) : null;
  const [initial] = useState(() => item ?? { ...initialValues(type.schema), status: "Draft" });
  const label = labelOf(type);

  if (id && !item) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#0F2A24]/6 text-[#0F2A24]/60">
          <SearchX aria-hidden="true" className="h-6 w-6" />
        </span>
        <h1 className="mt-4 font-display text-xl font-bold text-[#0F2A24]">{label} not found</h1>
        <p className="mt-2 text-sm text-[#0F2A24]/60">
          It may have been deleted. Return to the list to see the current content.
        </p>
        <AdminButton href={type.basePath} className="mt-6">
          Back to {type.title}
        </AdminButton>
      </div>
    );
  }

  // Returns the saved item, { fieldErrors } for server validation messages, or null on failure.
  const onSave = async (values, status) => {
    const name = values[type.titleKey];
    try {
      const saved = item ? await update(type.collection, item.id, values) : await create(type.collection, values);
      notify(status === "Published" ? `${name} published. It is live on the website now.` : `Draft of ${name} saved. Drafts are not visible on the website.`);
      if (status === "Published") router.push(type.basePath);
      else if (!item) router.replace(`${type.basePath}/${saved.id}/edit`);
      return saved;
    } catch (err) {
      notify(err.message, "error");
      return err.fieldErrors && Object.keys(err.fieldErrors).length ? { fieldErrors: err.fieldErrors } : null;
    }
  };

  return (
    <ContentEditor
      schema={withItemSuggestions(type.prepareSchema?.(type.schema, data) ?? type.schema, type.suggestFrom, data)}
      title={item ? `Edit ${label}` : `Add New ${label}`}
      backHref={type.basePath}
      backLabel={`Back to ${type.title}`}
      publishLabel={`Publish ${label}`}
      previewType={type.previewType}
      previewContext={type.previewContext?.(data)}
      singular={type.singular}
      initial={initial}
      savedStatus={item?.status}
      onSave={onSave}
    />
  );
}
