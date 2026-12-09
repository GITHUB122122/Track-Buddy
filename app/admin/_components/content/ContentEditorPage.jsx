"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SearchX } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import ContentEditor from "@/app/admin/_components/editor/ContentEditor";
import { initialValues } from "@/app/admin/_components/editor/editorUtils";
import { TEMPORARY_NOTE, useAdminStore } from "@/app/admin/_lib/AdminStore";
import { contentTypes, labelOf } from "@/app/admin/_data/contentTypes";

/** Add (no id) or Edit (id) page for a page-based content type, saving into the admin store. */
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
          It may have been deleted, or it was added before the page was refreshed. Local changes last only until the tab is refreshed.
        </p>
        <AdminButton href={type.basePath} className="mt-6">
          Back to {type.title}
        </AdminButton>
      </div>
    );
  }

  const onSave = (values, status) => {
    const name = values[type.titleKey];
    if (item) {
      update(type.collection, item.id, values);
    } else {
      const newId = create(type.collection, values);
      if (status === "Draft") router.replace(`${type.basePath}/${newId}/edit`);
    }
    notify(status === "Published" ? `${name} published. ${TEMPORARY_NOTE}` : `Draft of ${name} saved. ${TEMPORARY_NOTE}`);
    if (status === "Published") router.push(type.basePath);
  };

  return (
    <ContentEditor
      schema={type.schema}
      title={item ? `Edit ${label}` : `Add New ${label}`}
      backHref={type.basePath}
      backLabel={`Back to ${type.title}`}
      publishLabel={`Publish ${label}`}
      previewType={type.previewType}
      singular={type.singular}
      initial={initial}
      savedStatus={item?.status}
      onSave={onSave}
    />
  );
}
