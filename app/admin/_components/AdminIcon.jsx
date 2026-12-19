import { CalendarDays, FileText, House, Images, Inbox, LayoutDashboard, Map, MapPinned, Mountain, Package, Newspaper, Settings, Star, UserRound, Users } from "lucide-react";

const icons = { CalendarDays, FileText, House, Images, Inbox, LayoutDashboard, Map, MapPinned, Mountain, Package, Newspaper, Settings, Star, UserRound, Users };

/** Renders a lucide icon by name (names used in _data/navigation.js). */
export default function AdminIcon({ name, ...props }) {
  const Icon = icons[name];
  return Icon ? <Icon aria-hidden="true" {...props} /> : null;
}
