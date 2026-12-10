"use client";

/* eslint-disable @next/next/no-img-element -- stored uploads and remote library photos */

import { useMemo, useRef, useState } from "react";
import { Eye, Pencil, RefreshCw, Trash2 } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import ConfirmModal from "@/app/admin/_components/ConfirmModal";
import FormModal from "@/app/admin/_components/FormModal";
import Modal from "@/app/admin/_components/Modal";
import ImageManager from "@/app/admin/_components/editor/ImageManager";
import ManagementList from "@/app/admin/_components/table/ManagementList";
import RowActions from "@/app/admin/_components/table/RowActions";
import { ACCEPTED_IMAGES, MAX_IMAGE_MB } from "@/app/admin/_components/editor/editorUtils";
import { sortLatest, useAdminStore } from "@/app/admin/_lib/AdminStore";
import { formatDate } from "@/app/admin/_components/format";

import { mediaFields as renameFields } from "@/app/admin/_data/formSchemas";

// After a replace, the browser may still hold the old file for a few minutes; a version query avoids that here.
const srcOf = (m) => (m.version ? `${m.url}?v=${m.version}` : m.url);

/** Media library (MongoDB GridFS): upload, preview, rename, replace and delete images. */
export default function MediaManager() {
  const { data, updateMedia, replaceMedia, removeMedia, notify } = useAdminStore();
  const [previewing, setPreviewing] = useState(null);
  const [renaming, setRenaming] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const replaceInput = useRef(null);
  const replaceTarget = useRef(null);
  const items = useMemo(() => sortLatest(data.media), [data.media]);

  // ImageManager has already uploaded the files and added them to the library.
  const upload = (images) => notify(`${images.length} ${images.length === 1 ? "image" : "images"} uploaded.`);

  const startReplace = (item) => {
    replaceTarget.current = item;
    replaceInput.current?.click();
  };

  return (
    <>
      <div className="mb-5 rounded-xl border border-[#0F2A24]/8 bg-white p-4 shadow-[0_1px_2px_rgba(15,42,36,0.04)]">
        <h2 className="mb-3 text-sm font-semibold text-[#0F2A24]">Add images</h2>
        <ImageManager id="media-upload" value={[]} onChange={upload} multiple compact />
      </div>

      <ManagementList
        title="Media Library"
        description="Photos available to the website. Select new images above."
        noun="images"
        items={items}
        searchKeys={["name", "alt", "source"]}
        filters={[{ key: "source", label: "All sources", options: ["Website photo library", "Uploaded"] }]}
        pageSize={12}
        empty="No images yet."
        renderItems={(visible) => (
          <ul className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {visible.map((m, i) => (
              <li
                key={m.id}
                className="group animate-[admin-rise_0.35s_ease-out_both] overflow-hidden rounded-xl border border-[#0F2A24]/8 bg-white transition-shadow hover:shadow-md motion-reduce:animate-none"
                style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}
              >
                <button type="button" onClick={() => setPreviewing(m)} className="relative block aspect-[4/3] w-full overflow-hidden bg-[#0F2A24]/6" aria-label={`Preview ${m.name}`}>
                  <img src={srcOf(m)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </button>
                <div className="p-2.5">
                  <p className="line-clamp-1 text-sm font-semibold text-[#0F2A24]" title={m.name}>
                    {m.name}
                  </p>
                  <p className="line-clamp-1 text-xs text-[#0F2A24]/50">{m.source}</p>
                  <div className="mt-1.5 -mr-1.5 -ml-1.5 flex justify-between">
                    <RowActions
                      actions={[
                        { label: `Preview ${m.name}`, icon: Eye, onClick: () => setPreviewing(m) },
                        { label: `Rename ${m.name}`, icon: Pencil, onClick: () => setRenaming(m) },
                        { label: `Replace ${m.name}`, icon: RefreshCw, onClick: () => startReplace(m) },
                        { label: `Delete ${m.name}`, icon: Trash2, tone: "danger", onClick: () => setPendingDelete(m) },
                      ]}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        note="Replacing an image updates every page that uses it. Images still used by content cannot be deleted."
      />

      <input
        ref={replaceInput}
        type="file"
        accept={ACCEPTED_IMAGES}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          const target = replaceTarget.current;
          e.target.value = "";
          if (!file || !target) return;
          if (!ACCEPTED_IMAGES.split(",").includes(file.type) || file.size > MAX_IMAGE_MB * 1024 * 1024) {
            notify(`Use a JPG, PNG, WebP, AVIF or GIF image under ${MAX_IMAGE_MB} MB.`, "error");
            return;
          }
          notify(`Uploading a new file for ${target.name}.`, "info");
          try {
            await replaceMedia(target.id, file);
            notify(`${target.name} replaced. Pages using it show the new image.`);
          } catch (err) {
            notify(err.message, "error");
          }
        }}
      />

      <Modal open={!!previewing} onClose={() => setPreviewing(null)} title={previewing?.name ?? ""} description={previewing?.source} size="lg"
        footer={
          previewing && (
            <>
              <AdminButton variant="secondary" onClick={() => (setRenaming(previewing), setPreviewing(null))}>
                Rename
              </AdminButton>
              <AdminButton variant="secondary" onClick={() => (startReplace(previewing), setPreviewing(null))}>
                Replace
              </AdminButton>
              <AdminButton onClick={() => setPreviewing(null)} data-autofocus>
                Close
              </AdminButton>
            </>
          )
        }
      >
        {previewing && (
          <>
            <img src={srcOf(previewing)} alt={previewing.alt || previewing.name} className="w-full rounded-lg bg-[#0F2A24]/6 object-contain" />
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#0F2A24]/50">Alt text</dt>
                <dd className="text-[#0F2A24]">{previewing.alt || "Not set"}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#0F2A24]/50">Added</dt>
                <dd className="text-[#0F2A24]">{previewing.createdAt ? formatDate(previewing.createdAt.slice(0, 10)) : "Original site photo"}</dd>
              </div>
            </dl>
          </>
        )}
      </Modal>

      <FormModal
        open={!!renaming}
        onClose={() => setRenaming(null)}
        title={`Rename ${renaming?.name ?? ""}`}
        fields={renameFields}
        initialValues={renaming ?? {}}
        submitLabel="Save"
        onSubmit={async (values) => {
          try {
            await updateMedia(renaming.id, values);
            notify(`Image renamed to ${values.name}.`);
            setRenaming(null);
          } catch (err) {
            notify(err.message, "error");
            return { fieldErrors: err.fieldErrors };
          }
        }}
      />

      <ConfirmModal
        open={!!pendingDelete}
        title="Delete image?"
        itemName={pendingDelete?.name}
        message="The image is permanently deleted. Images still used by content cannot be deleted."
        onClose={() => setPendingDelete(null)}
        onConfirm={async () => {
          try {
            await removeMedia(pendingDelete.id);
            notify(`${pendingDelete.name} deleted.`);
            setPendingDelete(null);
          } catch (err) {
            notify(err.message, "error");
          }
        }}
      />
    </>
  );
}
