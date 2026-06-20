"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  Languages,
  Video,
  VideoIcon,
  BookOpen,
  Settings,
  User,
  ChevronDown,
} from "lucide-react";

const NAV_LINKS = [
  { href: "/dashboard",              label: "Dashboard",      icon: LayoutDashboard },
  { href: "/translate/text",         label: "Dịch thuật",     icon: Languages },
  { href: "/meetings/video/lobby",   label: "Video Meeting",  icon: VideoIcon,  badge: "NEW" },
  { href: "/meetings/live",          label: "Live Transcript", icon: Video },
  { href: "/glossaries",             label: "Từ điển",        icon: BookOpen },
];

interface TopbarProps {
  showNav?: boolean;
  rightSlot?: React.ReactNode;
}

export function Topbar({ showNav = true, rightSlot }: TopbarProps) {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 w-full bg-white"
      style={{ borderBottom: "1px solid #e2e8f0" }}
    >
      <div className="flex items-center justify-between h-14 px-6 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xl">🍍</span>
          <span
            className="font-bold text-base tracking-tight"
            style={{ color: "#1e3a8a" }}
          >
            Mít-Translate
          </span>
        </Link>

        {/* Navigation */}
        {showNav && (
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label, icon: Icon, badge }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all relative",
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-blue-900 hover:bg-slate-100"
                  )}
                  style={active ? { backgroundColor: "#1e3a8a" } : {}}
                >
                  <Icon size={15} />
                  {label}
                  {badge && !active && (
                    <span
                      className="ml-0.5 px-1.5 py-0.5 rounded text-xs font-bold leading-none"
                      style={{ background: "#fce7f3", color: "#9d174d", fontSize: "10px" }}
                    >
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right slot */}
        <div className="flex items-center gap-2">
          {rightSlot}
          {showNav && (
            <button
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-all"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: "#1e3a8a" }}
              >
                U
              </div>
              <ChevronDown size={14} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
