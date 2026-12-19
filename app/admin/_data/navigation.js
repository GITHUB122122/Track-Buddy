// Admin sidebar navigation. `icon` names map to lucide icons in _components/AdminIcon.jsx.
export const adminNav = [
  { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
  { label: "Homepage", href: "/admin/homepage", icon: "House" },
  { label: "Treks", href: "/admin/treks", icon: "Mountain" },
  { label: "Departures", href: "/admin/departures", icon: "CalendarDays" },
  { label: "Trek Regions", href: "/admin/trek-regions", icon: "Map" },
  { label: "Destinations", href: "/admin/destinations", icon: "MapPinned" },
  { label: "Packages", href: "/admin/packages", icon: "Package" },
  { label: "Blogs", href: "/admin/blogs", icon: "Newspaper" },
  { label: "Pages & Policies", href: "/admin/pages", icon: "FileText" },
  { label: "Enquiries", href: "/admin/enquiries", icon: "Inbox" },
  { label: "Customers", href: "/admin/customers", icon: "UserRound" },
  { label: "Reviews", href: "/admin/reviews", icon: "Star" },
  { label: "Trek Leaders", href: "/admin/team", icon: "Users" },
  { label: "Media Library", href: "/admin/media", icon: "Images" },
  { label: "Settings", href: "/admin/settings", icon: "Settings" },
];

export const findNavItem = (pathname) =>
  adminNav.find((item) => (item.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(item.href)));

// Add and Edit pages below a section, shown as a third breadcrumb in the admin header.
const singulars = { treks: "Trek", departures: "Departure", "trek-regions": "Trek Region", destinations: "Destination", packages: "Package", blogs: "Blog" };

export function findSubPage(pathname = "") {
  const match = pathname.match(/^\/admin\/(treks|departures|trek-regions|destinations|packages|blogs)\/(new|[^/]+\/edit)$/);
  if (!match) return null;
  return match[2] === "new" ? `Add New ${singulars[match[1]]}` : `Edit ${singulars[match[1]]}`;
}
