"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Eye } from "lucide-react";
import AdminIcon from "@/app/admin/_components/AdminIcon";
import StatusBadge from "@/app/admin/_components/StatusBadge";
import DataTable, { TitleCell } from "@/app/admin/_components/table/DataTable";
import RowActions from "@/app/admin/_components/table/RowActions";
import { UpdatedCell } from "@/app/admin/_components/content/ContentListPage";
import { usePreview, viewAction } from "@/app/admin/_components/content/usePreview";
import { EnquirerCell, sortByReceived } from "@/app/admin/_components/managers/EnquiriesManager";
import { Rating, ReviewerCell } from "@/app/admin/_components/managers/ReviewsManager";
import { contentTypes } from "@/app/admin/_data/contentTypes";
import { sortLatest, useAdminStore } from "@/app/admin/_lib/AdminStore";
import { formatDate } from "@/app/admin/_components/format";
import { htmlToText } from "@/app/admin/_lib/sanitizeHtml";
import { images } from "@/data/site";

const LIMIT = 5;

/** One overview card: heading with total count, View All link and a compact table. */
function OverviewTable({ title, href, icon, total, children, index }) {
  return (
    <section
      aria-labelledby={`overview-${href.split("/").pop()}`}
      className="animate-[admin-rise_0.45s_ease-out_both] overflow-hidden rounded-xl border border-[#0F2A24]/8 bg-white shadow-[0_1px_2px_rgba(15,42,36,0.04)] motion-reduce:animate-none"
      style={{ animationDelay: `${120 + index * 60}ms` }}
    >
      <header className="flex items-center justify-between gap-3 border-b border-[#0F2A24]/8 px-4 py-3">
        <h2 id={`overview-${href.split("/").pop()}`} className="flex items-center gap-2.5 font-display text-[15px] font-bold text-[#0F2A24]">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#F2B441]/20 text-[#0F2A24]">
            <AdminIcon name={icon} className="h-4 w-4" />
          </span>
          {title}
          <span className="rounded-full bg-[#0F2A24]/6 px-2 py-0.5 text-xs font-semibold text-[#0F2A24]/60">{total} total</span>
        </h2>
        <Link href={href} className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#2F7A55] hover:text-[#0F2A24]">
          View All
          <span className="sr-only"> {title.replace(/^(Latest|Recent) /, "").toLowerCase()}</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </header>
      {children}
    </section>
  );
}

export default function DashboardOverview() {
  const { data } = useAdminStore();
  const { open: openPreview, node: previewNode } = usePreview();

  const counts = [
    { label: "Treks", value: data.treks.length, href: "/admin/treks" },
    { label: "Destinations", value: data.destinations.length, href: "/admin/destinations" },
    { label: "Blogs", value: data.blogs.length, href: "/admin/blogs" },
    { label: "New enquiries", value: data.enquiries.filter((e) => e.status === "New").length, href: "/admin/enquiries" },
    { label: "Pending reviews", value: data.reviews.filter((r) => r.status === "Pending").length, href: "/admin/reviews" },
    { label: "Trek leaders", value: data.team.length, href: "/admin/team" },
  ];

  const contentSection = (key, title, icon, index) => {
    const type = contentTypes[key];
    const rows = sortLatest(data[type.collection]).slice(0, LIMIT);
    const name = (item) => item[type.titleKey] || `Untitled ${type.singular}`;
    return (
      <OverviewTable key={key} title={title} href={type.basePath} icon={icon} total={data[type.collection].length} index={index}>
        <DataTable
          compact
          caption={title}
          rows={rows}
          empty={`No ${type.singular}s yet.`}
          columns={[
            {
              key: "title",
              label: type.title.replace(/s$/, ""),
              render: (item) => <TitleCell image={item[type.imageKey]} title={name(item)} description={htmlToText(item[type.descriptionKey] ?? "")} chip={item.sample} />,
            },
            { key: "category", label: type.categoryLabel, hideBelow: "lg", render: (item) => item[type.categoryKey] || <span className="text-[#0F2A24]/40">Not set</span> },
            { key: "status", label: "Status", hideBelow: "sm", render: (item) => <StatusBadge status={item.status} /> },
            { key: "updated", label: "Updated", hideBelow: "xl", render: (item) => <UpdatedCell item={item} /> },
          ]}
          actions={(item) => <RowActions actions={[viewAction(item, { previewType: type.previewType, title: name(item), openPreview })]} />}
        />
      </OverviewTable>
    );
  };

  return (
    <>
      {/* Welcome banner */}
      <section className="relative isolate mb-6 animate-[admin-rise_0.45s_ease-out_both] overflow-hidden rounded-2xl bg-[#0F2A24] px-5 py-6 text-white shadow-[0_12px_30px_-20px_rgba(15,42,36,0.6)] motion-reduce:animate-none sm:px-7">
        <Image src={images.peakClouds} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="-z-20 object-cover opacity-35" preload />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0F2A24] via-[#0F2A24]/90 to-[#0F2A24]/50" />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F2B441] uppercase">Tripophile Admin</p>
            <h1 className="mt-1.5 font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
              Welcome back, <em className="font-normal italic text-[#F2B441]">Admin.</em>
            </h1>
            <p className="mt-1 text-sm text-white/70">Here is the latest content across your website.</p>
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:w-auto">
            {counts.map((c) => (
              <li key={c.label}>
                <Link
                  href={c.href}
                  className="block min-w-[88px] rounded-xl border border-white/12 bg-white/8 px-3 py-2 backdrop-blur-sm transition-colors hover:border-[#F2B441]/60 hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-[#F2B441]"
                >
                  <span className="block font-display text-xl leading-none font-bold">{c.value}</span>
                  <span className="mt-1 block text-[11px] leading-tight text-white/70">{c.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="space-y-5">
        {contentSection("blogs", "Latest Blogs", "Newspaper", 0)}
        {contentSection("treks", "Latest Treks", "Mountain", 1)}
        {contentSection("destinations", "Latest Destinations", "MapPinned", 2)}

        <OverviewTable title="Recent Enquiries" href="/admin/enquiries" icon="Inbox" total={data.enquiries.length} index={3}>
          <DataTable
            compact
            caption="Recent enquiries"
            rows={sortByReceived(data.enquiries).slice(0, LIMIT)}
            empty="No enquiries yet."
            columns={[
              { key: "name", label: "From", render: (e) => <EnquirerCell enquiry={e} /> },
              { key: "subject", label: "Enquiry", render: (e) => <span className="line-clamp-1 font-medium text-[#0F2A24]">{e.subject}</span> },
              { key: "type", label: "Type", hideBelow: "lg" },
              { key: "receivedAt", label: "Received", hideBelow: "md", render: (e) => <span className="whitespace-nowrap">{formatDate(e.receivedAt?.slice(0, 10))}</span> },
              { key: "status", label: "Status", hideBelow: "sm", render: (e) => <StatusBadge status={e.status} /> },
            ]}
            actions={(e) => <RowActions actions={[{ label: `View enquiry from ${e.name}`, icon: Eye, href: `/admin/enquiries?open=${e.id}` }]} />}
          />
        </OverviewTable>

        <OverviewTable title="Latest Reviews" href="/admin/reviews" icon="Star" total={data.reviews.length} index={4}>
          <DataTable
            compact
            caption="Latest reviews"
            rows={sortLatest(data.reviews).slice(0, LIMIT)}
            empty="No reviews yet."
            columns={[
              { key: "author", label: "Reviewer", render: (r) => <ReviewerCell review={r} /> },
              { key: "text", label: "Review", hideBelow: "md", render: (r) => <p className="line-clamp-1 max-w-[52ch] text-xs">{r.text}</p> },
              { key: "rating", label: "Rating", hideBelow: "sm", render: (r) => <Rating value={r.rating} /> },
              { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            ]}
            actions={(r) => <RowActions actions={[viewAction(r, { previewType: "review", title: `review by ${r.author}`, openPreview })]} />}
          />
        </OverviewTable>

        <OverviewTable title="Trek Leaders" href="/admin/team" icon="Users" total={data.team.length} index={5}>
          <DataTable
            compact
            caption="Trek leaders"
            rows={data.team.slice(0, LIMIT)}
            empty="No trek leader profiles yet."
            columns={[
              { key: "name", label: "Trek leader", render: (m) => <TitleCell image={m.photo} title={m.name} description={m.designation} chip={m.sample} round /> },
              { key: "experience", label: "Experience", hideBelow: "sm", render: (m) => m.experience || <span className="text-[#0F2A24]/40">Not set</span> },
              { key: "biography", label: "Biography", hideBelow: "lg", render: (m) => <p className="line-clamp-1 max-w-[52ch] text-xs">{m.biography}</p> },
              { key: "status", label: "Status", hideBelow: "md", render: (m) => <StatusBadge status={m.status} /> },
            ]}
            actions={(m) => <RowActions actions={[viewAction(m, { previewType: "team", title: m.name, openPreview })]} />}
          />
        </OverviewTable>
      </div>
      {previewNode}
    </>
  );
}
