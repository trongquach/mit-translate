import Link from "next/link";
import type { Metadata } from "next";
import {
  Mic,
  FileText,
  Languages,
  Zap,
  Users,
  ArrowRight,
  CheckCircle,
  Play,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Mít-Translate — Nền tảng Dịch thuật AI & Tóm tắt Cuộc họp",
  description:
    "Dịch 100+ ngôn ngữ với AI. Transcribe & tóm tắt cuộc họp tự động. Tiết kiệm 80% thời gian.",
};

const FEATURES = [
  {
    icon: Languages,
    title: "Dịch thuật thông minh",
    desc: "100+ ngôn ngữ, nhận biết ngữ cảnh chuyên ngành (y tế, pháp lý, kỹ thuật).",
    color: "#dbeafe",
    iconColor: "#1e3a8a",
  },
  {
    icon: Mic,
    title: "Live Transcription",
    desc: "Ghi âm & hiển thị transcript song ngữ theo thời gian thực với AI Whisper.",
    color: "#d1fae5",
    iconColor: "#065f46",
  },
  {
    icon: FileText,
    title: "Tóm tắt cuộc họp",
    desc: "Executive summary, action items, quyết định quan trọng được trích xuất tự động.",
    color: "#fef3c7",
    iconColor: "#92400e",
  },
  {
    icon: Zap,
    title: "Tức thì & Chính xác",
    desc: "Kết quả dịch trong < 2 giây. Độ chính xác ≥ 95% với GPT-4o.",
    color: "#ede9fe",
    iconColor: "#5b21b6",
  },
  {
    icon: Users,
    title: "Cộng tác nhóm",
    desc: "Chia sẻ transcript, summary với team. Tích hợp Notion, Slack (Phase 2).",
    color: "#fce7f3",
    iconColor: "#9d174d",
  },
  {
    icon: FileText,
    title: "Export đa định dạng",
    desc: "Xuất PDF, DOCX, SRT phụ đề. Giữ nguyên định dạng bản gốc.",
    color: "#ffedd5",
    iconColor: "#9a3412",
  },
];

const PLANS = [
  {
    name: "Free",
    price: "0",
    features: ["50,000 ký tự/tháng", "60 phút họp/tháng", "3 ngôn ngữ", "Export TXT"],
    cta: "Bắt đầu miễn phí",
    highlight: false,
  },
  {
    name: "Pro",
    price: "299K",
    features: ["2M ký tự/tháng", "600 phút họp/tháng", "100+ ngôn ngữ", "Export PDF/DOCX", "Từ điển tùy chỉnh", "Priority support"],
    cta: "Dùng thử 14 ngày",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Liên hệ",
    features: ["Unlimited", "Unlimited", "100+ ngôn ngữ", "On-premise option", "SLA 99.9%", "Dedicated support"],
    cta: "Liên hệ tư vấn",
    highlight: false,
  },
];

const STATS = [
  { value: "100+", label: "Ngôn ngữ hỗ trợ" },
  { value: "95%", label: "Độ chính xác" },
  { value: "<2s", label: "Tốc độ dịch" },
  { value: "4h", label: "Max họp/lần" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ===== NAVBAR ===== */}
      <header
        className="sticky top-0 z-50 bg-white"
        style={{ borderBottom: "1px solid #e2e8f0" }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between h-14 px-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍍</span>
            <span className="font-bold text-base" style={{ color: "#1e3a8a" }}>
              Mít-Translate
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-900 transition-colors">Tính năng</a>
            <a href="#pricing" className="hover:text-blue-900 transition-colors">Bảng giá</a>
            <a href="#about" className="hover:text-blue-900 transition-colors">Giới thiệu</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/translate/text" className="btn btn-ghost text-sm px-4 py-2">
              Đăng nhập
            </Link>
            <Link href="/translate/text" className="btn btn-primary text-sm px-4 py-2">
              Dùng thử miễn phí
            </Link>
          </div>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pt-24 pb-20 px-6">
        {/* Subtle background decoration */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% -10%, rgba(30,58,138,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-4xl mx-auto text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            style={{ background: "#dbeafe", color: "#1e3a8a" }}>
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-live-pulse" />
            Powered by GPT-4o & Whisper API
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: "#0f172a" }}>
            Nghe.{" "}
            <span style={{ color: "#1e3a8a" }}>Hiểu.</span>
            {" "}Kết nối.
          </h1>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Nền tảng AI dịch thuật 100+ ngôn ngữ và tóm tắt cuộc họp thông minh.
            Transcript real-time, action items tự động, export mọi định dạng.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/meetings/live"
              className="btn btn-primary gap-2 px-6 py-3 text-base"
            >
              <Play size={18} />
              Demo Live Meeting
            </Link>
            <Link
              href="/translate/text"
              className="btn btn-secondary gap-2 px-6 py-3 text-base"
            >
              Thử dịch ngay
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-1 mt-8 text-sm text-slate-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2">Được tin dùng bởi <strong>1,000+</strong> doanh nghiệp</span>
          </div>
        </div>

        {/* Hero UI Preview */}
        <div className="max-w-5xl mx-auto mt-16 relative">
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              border: "1px solid #e2e8f0",
              boxShadow: "0 24px 64px rgba(30,58,138,0.12)",
            }}
          >
            {/* Mock browser chrome */}
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}
            >
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div
                className="flex-1 mx-4 h-6 rounded-md text-xs flex items-center px-3 text-slate-400"
                style={{ background: "white", border: "1px solid #e2e8f0" }}
              >
                mit-translate.vn/meetings/live
              </div>
            </div>
            {/* Mock topbar */}
            <div
              className="flex items-center justify-between px-6 py-3"
              style={{ background: "white", borderBottom: "1px solid #e2e8f0" }}
            >
              <div className="flex items-center gap-2">
                <span className="text-base">🍍</span>
                <span className="font-bold text-sm" style={{ color: "#1e3a8a" }}>Mít-Translate</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: "#dbeafe", color: "#1e3a8a" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-live-pulse" />
                  LIVE
                </div>
                <span className="font-mono text-xs" style={{ color: "#1e3a8a" }}>03:15</span>
              </div>
            </div>
            {/* Mock panels */}
            <div className="grid grid-cols-2" style={{ background: "white", minHeight: 220 }}>
              <div className="p-5" style={{ borderRight: "1px solid #e2e8f0" }}>
                <p className="text-xs font-bold tracking-widest mb-3" style={{ color: "#1e3a8a" }}>ORIGINAL TRANSCRIPT</p>
                {[
                  { s: 0, lang: "VI", text: "Chào mọi người, tôi bắt đầu cuộc họp." },
                  { s: 1, lang: "EN", text: "Hello, everyone. Let's begin the meeting." },
                  { s: 0, lang: "VI", text: "Chúng ta cần xem xét lại kế hoạch Q3..." },
                ].map((line, i) => (
                  <div key={i} className={`mb-3 ${i === 2 ? "transcript-line-active" : ""}`}>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold mb-1"
                      style={{ background: i % 2 === 0 ? "#dbeafe" : "#d1fae5", color: i % 2 === 0 ? "#1e3a8a" : "#065f46" }}
                    >
                      Speaker {line.s} · {line.lang}
                    </span>
                    <p className="text-sm text-slate-700">{line.text}{i === 2 && <span className="animate-cursor-blink">▌</span>}</p>
                  </div>
                ))}
              </div>
              <div className="p-5">
                <p className="text-xs font-bold tracking-widest mb-3" style={{ color: "#1e3a8a" }}>ENGLISH SUBTITLES</p>
                {[
                  { s: 0, text: "Hello everyone, I am starting today's meeting." },
                  { s: 1, text: "Hello, everyone. Let's begin the meeting." },
                  { s: 0, text: "We need to review the Q3 plan..." },
                ].map((line, i) => (
                  <div key={i} className="mb-3">
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold mb-1"
                      style={{ background: i % 2 === 0 ? "#dbeafe" : "#d1fae5", color: i % 2 === 0 ? "#1e3a8a" : "#065f46" }}
                    >
                      Speaker {line.s}
                    </span>
                    <p className="text-sm" style={{ color: i === 2 ? "#1e3a8a" : "#374151", opacity: i === 2 ? 1 : 0.85 }}>{line.text}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Mock control bar */}
            <div
              className="flex items-center justify-center gap-8 py-3"
              style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}
            >
              <span className="text-sm font-medium" style={{ color: "#1e3a8a" }}>VI → EN ▾</span>
              <button
                className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                style={{ background: "#1e3a8a" }}
              >
                ⏸
              </button>
              <span className="text-sm font-medium" style={{ color: "#1e3a8a" }}>↓ Export</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-12 px-6" style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-bold" style={{ color: "#1e3a8a" }}>{value}</p>
              <p className="text-sm text-slate-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#0f172a" }}>Tất cả trong một nền tảng</h2>
            <p className="text-slate-500">Từ dịch thuật tức thì đến tóm tắt cuộc họp chuyên nghiệp</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc, color, iconColor }) => (
              <div
                key={title}
                className="p-6 rounded-2xl transition-all hover:shadow-md"
                style={{ border: "1px solid #e2e8f0" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: color }}
                >
                  <Icon size={22} style={{ color: iconColor }} />
                </div>
                <h3 className="font-semibold text-base mb-2" style={{ color: "#0f172a" }}>{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="py-20 px-6" style={{ background: "#f8fafc" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#0f172a" }}>Bảng giá đơn giản</h2>
            <p className="text-slate-500">Không phí ẩn. Hủy bất kỳ lúc nào.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map(({ name, price, features, cta, highlight }) => (
              <div
                key={name}
                className="p-7 rounded-2xl relative"
                style={{
                  background: highlight ? "#1e3a8a" : "white",
                  border: highlight ? "none" : "1px solid #e2e8f0",
                  boxShadow: highlight ? "0 8px 32px rgba(30,58,138,0.3)" : "none",
                }}
              >
                {highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-400 text-amber-900 text-xs font-bold rounded-full">
                    PHỔ BIẾN NHẤT
                  </span>
                )}
                <p className="font-semibold text-sm mb-1" style={{ color: highlight ? "#93c5fd" : "#475569" }}>{name}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold" style={{ color: highlight ? "white" : "#0f172a" }}>
                    {price}
                  </span>
                  {price !== "Liên hệ" && <span style={{ color: highlight ? "#93c5fd" : "#94a3b8" }}>đ/tháng</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm"
                      style={{ color: highlight ? "#bfdbfe" : "#475569" }}>
                      <CheckCircle size={15} style={{ color: highlight ? "#60a5fa" : "#10b981", flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/translate/text"
                  className="btn w-full justify-center py-2.5 text-sm font-semibold"
                  style={{
                    background: highlight ? "white" : "transparent",
                    color: highlight ? "#1e3a8a" : "#1e3a8a",
                    border: highlight ? "none" : "1.5px solid #1e3a8a",
                    borderRadius: "10px",
                  }}
                >
                  {cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: "#0f172a" }}>
            Sẵn sàng bắt đầu?
          </h2>
          <p className="text-slate-500 mb-8">
            Tham gia ngay hôm nay. Miễn phí, không cần thẻ tín dụng.
          </p>
          <Link href="/translate/text" className="btn btn-primary px-8 py-3.5 text-base">
            Dùng thử miễn phí ngay
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="py-8 px-6 text-center text-sm text-slate-400"
        style={{ borderTop: "1px solid #e2e8f0" }}
      >
        <p>© 2026 Mít-Translate. Được xây dựng với 🍍 tại Việt Nam.</p>
      </footer>
    </div>
  );
}
