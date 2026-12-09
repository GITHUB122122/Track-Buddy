/** Compact admin footer with copyright and panel branding. */
export default function AdminFooter() {
  return (
    <footer className="flex flex-col items-center gap-1 border-t border-[#0F2A24]/8 px-4 py-4 text-center text-xs text-[#0F2A24]/45 sm:flex-row sm:justify-between sm:px-6 sm:text-left">
      <p>© {new Date().getFullYear()} Tripophile Adventures. All rights reserved.</p>
      <p>
        Tripophile <span className="font-semibold text-[#2F7A55]">Admin Panel</span> · Frontend preview
      </p>
    </footer>
  );
}
