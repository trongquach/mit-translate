import type { Metadata } from "next";
import Link from "next/link";
import { Topbar } from "@/components/Topbar";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Languages,
  Video,
  FileText,
  Clock,
  TrendingUp,
  Plus,
  ArrowRight,
  Zap,
  VideoIcon,
} from "lucide-react";

export const metadata: Metadata = { title: "Dashboard — Mít-Translate" };

const RECENT_TRANSLATIONS = [
  { id: 1, text: "Báo cáo tài chính Q2 2026.docx", langs: "VI → EN", chars: 12400, time: "2 giờ trước", status: "completed" as const },
  { id: 2, text: "Hợp đồng dịch vụ tư vấn...", langs: "EN → VI", chars: 8200, time: "5 giờ trước", status: "completed" as const },
  { id: 3, text: "Technical specification...", langs: "EN → VI", chars: 3100, time: "Hôm qua", status: "completed" as const },
];

const RECENT_MEETINGS = [
  { id: "meet-001", title: "Q2 Planning Meeting", date: "20/06/2026", duration: "1:23:45", speakers: 4, status: "completed" as const },
  { id: "meet-002", title: "Product Review — Sprint 12", date: "18/06/2026", duration: "0:45:20", speakers: 6, status: "completed" as const },
  { id: "meet-003", title: "Client Onboarding — ABC Corp", date: "17/06/2026", duration: "1:05:00", speakers: 3, status: "completed" as const },
];

const QUICK_ACTIONS = [
  { href: "/translate/text",         label: "Dịch văn bản",    icon: Languages,  color: "#dbeafe", iconColor: "#1e3a8a" },
  { href: "/translate/document",     label: "Dịch tài liệu", icon: FileText,   color: "#d1fae5", iconColor: "#065f46" },
  { href: "/meetings/video/lobby",   label: "Video Meeting",   icon: VideoIcon,  color: "#fce7f3", iconColor: "#9d174d", badge: "NEW" },
  { href: "/meetings/live",          label: "Live Transcript", icon: Video,      color: "#fef3c7", iconColor: "#92400e", badge: "LIVE" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white">
      <Topbar />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* ===== HEADER ===== */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1" style={{ color: "#0f172a" }}>Xin chào, User 👋</h1>
          <p className="text-slate-500 text-sm">Hôm nay là Thứ Sáu, 20/06/2026</p>
        </div>

        {/* ===== STATS CARDS ===== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Ký tự đã dịch", value: "284,200", sub: "tháng này", icon: Languages, color: "#dbeafe", iconColor: "#1e3a8a" },
            { label: "Phút họp đã xử lý", value: "347 ph", sub: "tháng này", icon: Video, color: "#d1fae5", iconColor: "#065f46" },
            { label: "Tài liệu đã dịch", value: "18", sub: "tháng này", icon: FileText, color: "#fef3c7", iconColor: "#92400e" },
            { label: "Còn lại tháng này", value: "72%", sub: "quota Pro", icon: TrendingUp, color: "#ede9fe", iconColor: "#5b21b6" },
          ].map(({ label, value, sub, icon: Icon, color, iconColor }) => (
            <div
              key={label}
              className="p-5 rounded-xl"
              style={{ border: "1px solid #e2e8f0" }}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-slate-400 font-medium">{label}</p>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: color }}>
                  <Icon size={15} style={{ color: iconColor }} />
                </div>
              </div>
              <p className="text-2xl font-bold" style={{ color: "#0f172a" }}>{value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        {/* ===== QUICK ACTIONS ===== */}
        <section className="mb-10">
          <h2 className="text-base font-semibold mb-4" style={{ color: "#0f172a" }}>Thao tác nhanh</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {QUICK_ACTIONS.map(({ href, label, icon: Icon, color, iconColor, badge }) => (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center gap-3 p-5 rounded-xl transition-all hover:shadow-md hover:-translate-y-0.5 relative"
                style={{ border: "1px solid #e2e8f0", textDecoration: "none" }}
              >
                {badge && (
                  <span
                    className="absolute top-3 right-3 px-1.5 py-0.5 rounded text-xs font-bold"
                    style={{ background: "#dbeafe", color: "#1e3a8a" }}
                  >
                    {badge}
                  </span>
                )}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: color }}>
                  <Icon size={22} style={{ color: iconColor }} />
                </div>
                <span className="text-sm font-medium text-center" style={{ color: "#374151" }}>{label}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          {/* ===== RECENT TRANSLATIONS ===== */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold" style={{ color: "#0f172a" }}>Dịch thuật gần đây</h2>
              <Link href="/translate/history" className="text-sm flex items-center gap-1"
                style={{ color: "#1e3a8a", textDecoration: "none" }}>
                Xem tất cả <ArrowRight size={13} />
              </Link>
            </div>
            <div className="space-y-2.5">
              {RECENT_TRANSLATIONS.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center gap-3 p-4 rounded-xl transition-all hover:bg-slate-50 cursor-pointer"
                  style={{ border: "1px solid #e2e8f0" }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "#dbeafe" }}>
                    <Languages size={14} style={{ color: "#1e3a8a" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "#0f172a" }}>{t.text}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs px-2 py-0.5 rounded font-medium" style={{ background: "#dbeafe", color: "#1e3a8a" }}>{t.langs}</span>
                      <span className="text-xs text-slate-400">{t.chars.toLocaleString()} ký tự</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <StatusBadge status={t.status} className="text-xs" />
                    <p className="text-xs text-slate-400 mt-1">{t.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ===== RECENT MEETINGS ===== */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold" style={{ color: "#0f172a" }}>Cuộc họp gần đây</h2>
              <Link href="/meetings" className="text-sm flex items-center gap-1"
                style={{ color: "#1e3a8a", textDecoration: "none" }}>
                Xem tất cả <ArrowRight size={13} />
              </Link>
            </div>
            <div className="space-y-2.5">
              {RECENT_MEETINGS.map((m) => (
                <Link
                  key={m.id}
                  href={`/meetings/${m.id}`}
                  className="flex items-center gap-3 p-4 rounded-xl transition-all hover:bg-slate-50 block"
                  style={{ border: "1px solid #e2e8f0", textDecoration: "none" }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "#d1fae5" }}>
                    <Video size={14} style={{ color: "#065f46" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "#0f172a" }}>{m.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-400">{m.date}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-xs flex items-center gap-1 text-slate-400">
                        <Clock size={11} /> {m.duration}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <StatusBadge status={m.status} className="text-xs" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Start new live meeting CTA */}
            <Link
              href="/meetings/video/lobby"
              className="mt-3 flex items-center justify-center gap-2 py-3 rounded-xl transition-all hover:shadow-md"
              style={{
                background: "#1e3a8a",
                color: "white",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.875rem",
              }}
            >
              <Zap size={15} /> Bắt đầu Video Meeting
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
