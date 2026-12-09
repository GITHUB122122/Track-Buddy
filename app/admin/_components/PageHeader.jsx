/** Page title row for admin screens: heading, short description and action buttons. */
export default function PageHeader({ title, description, actions }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F2A24]">{title}</h1>
        {description && <p className="mt-1 text-sm text-[#0F2A24]/60">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
