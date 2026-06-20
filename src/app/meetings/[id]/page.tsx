import type { Metadata } from "next";
import Link from "next/link";
import { Topbar } from "@/components/Topbar";
import { StatusBadge } from "@/components/StatusBadge";
import { SpeakerPill } from "@/components/SpeakerPill";
import {
  Download,
  Clock,
  Users,
  Calendar,
  CheckSquare,
  AlertCircle,
  ChevronRight,
  Lightbulb,
  Target,
} from "lucide-react";

export const metadata: Metadata = { title: "Q2 Planning Meeting — Mít-Translate" };

/* ============================================================
   MOCK DATA
   ============================================================ */
const MEETING = {
  id: "meet-001",
  title: "Q2 Planning Meeting",
  date: "20/06/2026",
  time: "09:00",
  duration: "01:23:45",
  speakers: ["Alice Nguyễn", "Bob Trần", "Charlie Lê", "Diana Phạm"],
  sourceLang: "VI",
  status: "completed" as const,
  executiveSummary:
    "Cuộc họp Q2 Planning thảo luận về 3 chủ đề chính: phân bổ ngân sách marketing, kế hoạch tuyển dụng Q3, và roadmap sản phẩm. Team đã đạt đồng thuận về ngân sách 500M VND cho marketing digital và cần tuyển 5 kỹ sư + 2 designer trong Q3.",
  keyTopics: ["Ngân sách Marketing Q3", "Kế hoạch tuyển dụng", "Product Roadmap Q4", "KPIs Q2 review"],
  actionItems: [
    { id: 1, task: "Gửi báo cáo tài chính Q1 cho ban giám đốc", assignee: "Bob Trần", deadline: "25/06/2026", priority: "high" },
    { id: 2, task: "Xây dựng JD và đăng tuyển 5 vị trí kỹ sư", assignee: "Diana Phạm", deadline: "30/06/2026", priority: "high" },
    { id: 3, task: "Hoàn thiện product roadmap Q4", assignee: "Charlie Lê", deadline: "28/06/2026", priority: "medium" },
    { id: 4, task: "Xác nhận ngân sách marketing với CFO", assignee: "Alice Nguyễn", deadline: "22/06/2026", priority: "high" },
  ],
  decisions: [
    "Phê duyệt ngân sách marketing 500M VND cho Q3",
    "Tập trung tuyển dụng kỹ sư backend và fullstack",
    "Dời deadline sản phẩm từ 30/09 sang 15/10/2026",
  ],
  openQuestions: [
    "Số lượng designer cần tuyển có thể tăng lên 3 không?",
    "Ngân sách dự phòng cho sự kiện offline Q4 là bao nhiêu?",
  ],
  nextMeeting: "27/06/2026 lúc 09:00",
};

const TRANSCRIPT = [
  { speakerId: 0, name: "Alice Nguyễn", time: "00:00", text: "Chào mọi người, tôi bắt đầu cuộc họp hôm nay. Chúng ta có 3 agenda chính cần thảo luận." },
  { speakerId: 1, name: "Bob Trần",     time: "00:28", text: "Tôi đã chuẩn bị slide tổng kết tài chính Q1. Doanh thu tăng 23% so với cùng kỳ năm ngoái." },
  { speakerId: 2, name: "Charlie Lê",   time: "02:15", text: "Về phía sản phẩm, chúng tôi đã hoàn thành 85% milestone Q2. Còn 2 tính năng chưa xong." },
  { speakerId: 3, name: "Diana Phạm",   time: "05:30", text: "HR đang tìm kiếm ứng viên. Tôi đề xuất mở rộng tuyển dụng sang thị trường remote toàn quốc." },
  { speakerId: 0, name: "Alice Nguyễn", time: "08:45", text: "Đồng ý với đề xuất remote. Điều đó sẽ giúp chúng ta tiếp cận talent pool rộng hơn." },
  { speakerId: 1, name: "Bob Trần",     time: "12:00", text: "Tôi xác nhận ngân sách marketing Q3 là 500 triệu VND, tập trung vào Google Ads và TikTok." },
];

/* ============================================================
   SUB-COMPONENTS
   ============================================================ */
function PriorityBadge({ p }: { p: string }) {
  const map: Record<string, { bg: string; fg: string; label: string }> = {
    high:   { bg: "#fee2e2", fg: "#991b1b", label: "Cao" },
    medium: { bg: "#fef3c7", fg: "#92400e", label: "Trung bình" },
    low:    { bg: "#d1fae5", fg: "#065f46", label: "Thấp" },
  };
  const c = map[p] || map.medium;
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold"
      style={{ background: c.bg, color: c.fg }}>
      {c.label}
    </span>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function MeetingDetailPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Topbar
        rightSlot={
          <div className="flex items-center gap-2">
            <StatusBadge status="completed" />
            <button className="btn btn-primary gap-2 text-sm px-4 py-2">
              <Download size={15} /> Xuất báo cáo
            </button>
          </div>
        }
      />

      {/* ===== MEETING HEADER ===== */}
      <div className="px-6 py-5 max-w-screen-xl mx-auto w-full" style={{ borderBottom: "1px solid #e2e8f0" }}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold mb-2" style={{ color: "#0f172a" }}>{MEETING.title}</h1>
            <div className="flex items-center gap-4 text-sm text-slate-500 flex-wrap">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} /> {MEETING.date} · {MEETING.time}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} /> {MEETING.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <Users size={14} /> {MEETING.speakers.length} người tham dự
              </span>
            </div>
            {/* Speakers */}
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              {MEETING.speakers.map((name, i) => (
                <SpeakerPill key={name} speakerId={i} lang="" showLang={false} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="flex-1 flex gap-0 max-w-screen-xl mx-auto w-full overflow-hidden" style={{ minHeight: "60vh" }}>
        {/* LEFT — Summary */}
        <div className="flex-1 overflow-y-auto px-6 py-6 max-w-2xl" style={{ borderRight: "1px solid #e2e8f0" }}>
          {/* Executive Summary */}
          <section className="mb-8">
            <h2 className="panel-title mb-3">Tóm tắt tổng quan</h2>
            <div className="p-5 rounded-xl" style={{ background: "#f0f6ff", border: "1px solid #dbeafe" }}>
              <p className="text-sm leading-relaxed" style={{ color: "#1e3a8a" }}>{MEETING.executiveSummary}</p>
            </div>
          </section>

          {/* Key Topics */}
          <section className="mb-8">
            <h2 className="panel-title mb-3">Chủ đề thảo luận</h2>
            <div className="flex flex-wrap gap-2">
              {MEETING.keyTopics.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-lg text-sm font-medium"
                  style={{ background: "#f8fafc", border: "1px solid #e2e8f0", color: "#475569" }}>
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* Action Items */}
          <section className="mb-8">
            <h2 className="panel-title mb-3">
              Action Items ({MEETING.actionItems.length})
            </h2>
            <div className="space-y-3">
              {MEETING.actionItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-4 rounded-xl transition-all hover:shadow-sm"
                  style={{ border: "1px solid #e2e8f0" }}
                >
                  <CheckSquare size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#1e3a8a" }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium mb-1.5" style={{ color: "#0f172a" }}>{item.task}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-slate-400">👤 {item.assignee}</span>
                      <span className="text-slate-200">·</span>
                      <span className="text-xs text-slate-400">📅 {item.deadline}</span>
                      <PriorityBadge p={item.priority} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Decisions */}
          <section className="mb-8">
            <h2 className="panel-title mb-3">Quyết định đã đưa ra</h2>
            <div className="space-y-2.5">
              {MEETING.decisions.map((d, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                    style={{ background: "#dbeafe", color: "#1e3a8a" }}>
                    {i + 1}
                  </div>
                  <p className="text-sm" style={{ color: "#374151" }}>{d}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Open Questions */}
          <section className="mb-8">
            <h2 className="panel-title mb-3">Câu hỏi còn mở</h2>
            <div className="space-y-2.5">
              {MEETING.openQuestions.map((q, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl"
                  style={{ background: "#fef9c3", border: "1px solid #fde68a" }}>
                  <AlertCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: "#92400e" }} />
                  <p className="text-sm" style={{ color: "#78350f" }}>{q}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Next Meeting */}
          <section>
            <h2 className="panel-title mb-3">Cuộc họp tiếp theo</h2>
            <div className="flex items-center gap-3 p-4 rounded-xl"
              style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
              <Calendar size={18} style={{ color: "#065f46" }} />
              <p className="text-sm font-semibold" style={{ color: "#065f46" }}>
                {MEETING.nextMeeting}
              </p>
            </div>
          </section>
        </div>

        {/* RIGHT — Transcript */}
        <div className="w-[420px] flex-shrink-0 flex flex-col">
          <div className="px-6 py-4 flex-shrink-0" style={{ borderBottom: "1px solid #e2e8f0" }}>
            <p className="panel-title">Transcript đầy đủ</p>
            {/* Timeline scrubber */}
            <div className="mt-2 flex items-center gap-3">
              <span className="text-xs text-slate-400 font-mono">00:00</span>
              <div className="flex-1 h-1.5 rounded-full" style={{ background: "#e2e8f0" }}>
                <div className="h-full rounded-full" style={{ width: "60%", background: "#1e3a8a" }} />
              </div>
              <span className="text-xs text-slate-400 font-mono">01:23</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
            {TRANSCRIPT.map((seg, i) => (
              <div key={i} className="group">
                <div className="flex items-center gap-2 mb-1.5">
                  <SpeakerPill speakerId={seg.speakerId} lang="" showLang={false} />
                  <span className="text-xs font-mono text-slate-400 group-hover:text-blue-600 cursor-pointer transition-colors">
                    [{seg.time}]
                  </span>
                </div>
                <p className="text-sm leading-relaxed pl-1" style={{ color: "#374151" }}>{seg.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
