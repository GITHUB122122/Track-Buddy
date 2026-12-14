const tones = {
  success: "bg-[#2F7A55]/10 text-[#2F7A55] ring-[#2F7A55]/20",
  warning: "bg-[#F2B441]/15 text-[#8A5D00] ring-[#F2B441]/40",
  info: "bg-sky-50 text-sky-700 ring-sky-200",
  neutral: "bg-[#0F2A24]/5 text-[#0F2A24]/60 ring-[#0F2A24]/10",
  danger: "bg-[#B42318]/8 text-[#B42318] ring-[#B42318]/20",
};

const statusTone = {
  Published: "success", Approved: "success", Active: "success", Converted: "success", "In use": "success",
  Draft: "warning", Pending: "warning", New: "warning", Scheduled: "info", Contacted: "info",
  Archived: "neutral", Hidden: "neutral", Closed: "neutral", Inactive: "neutral", Unused: "neutral",
  Rejected: "danger", Uploaded: "info",
  // Customer accounts
  Disabled: "danger", Verified: "success", Unverified: "warning",
  // Enquiry email delivery
  Sent: "success", Sending: "info", "Partly sent": "warning", Failed: "danger", "Not sent": "neutral", "Not recorded": "neutral",
};

export default function StatusBadge({ status }) {
  const tone = tones[statusTone[status] ?? "neutral"];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${tone}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
