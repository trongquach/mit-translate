"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { SpeakerPill } from "@/components/SpeakerPill";
import { Topbar } from "@/components/Topbar";
import { Pause, Play, Download, ChevronDown, Mic, MicOff } from "lucide-react";

/* ============================================================
   MOCK DATA — simulated real-time transcript
   ============================================================ */
const MOCK_TRANSCRIPT: Array<{
  id: number;
  speakerId: number;
  lang: string;
  original: string;
  translated: string;
  delay: number;
}> = [
  { id: 1, speakerId: 0, lang: "VI", original: "Chào mọi người, tôi bắt đầu cuộc họp hôm nay.", translated: "Hello everyone, I am starting today's meeting.", delay: 1000 },
  { id: 2, speakerId: 1, lang: "EN", original: "Hello, everyone. Let's begin the discussion.", translated: "Xin chào mọi người. Hãy bắt đầu thảo luận.", delay: 4000 },
  { id: 3, speakerId: 0, lang: "VI", original: "Chúng ta cần xem xét lại kế hoạch quý ba.", translated: "We need to review the Q3 plan.", delay: 7500 },
  { id: 4, speakerId: 2, lang: "VI", original: "Đồng ý. Ngân sách marketing cần được điều chỉnh.", translated: "Agreed. The marketing budget needs to be adjusted.", delay: 11000 },
  { id: 5, speakerId: 1, lang: "EN", original: "I think we should focus on digital channels first.", translated: "Tôi nghĩ chúng ta nên tập trung vào kênh kỹ thuật số trước.", delay: 14500 },
  { id: 6, speakerId: 0, lang: "VI", original: "Kế hoạch tuyển dụng Q3 thế nào rồi?", translated: "How is the Q3 hiring plan going?", delay: 18000 },
  { id: 7, speakerId: 2, lang: "VI", original: "Chúng tôi cần thêm 5 kỹ sư phần mềm và 2 designer.", translated: "We need 5 more software engineers and 2 designers.", delay: 21000 },
  { id: 8, speakerId: 1, lang: "EN", original: "That aligns with our growth projections for Q4.", translated: "Điều đó phù hợp với dự báo tăng trưởng Q4 của chúng ta.", delay: 24000 },
  { id: 9, speakerId: 0, lang: "VI", original: "Tốt. Mọi người có câu hỏi gì không?", translated: "Good. Does anyone have any questions?", delay: 27000 },
  { id: 10, speakerId: 2, lang: "VI", original: "Cuộc họp tiếp theo sẽ vào thứ Sáu tuần này lúc 9 giờ sáng.", translated: "The next meeting will be this Friday at 9 AM.", delay: 30000 },
];

const LANG_PAIRS = [
  { source: "VI", target: "EN", label: "VI → EN" },
  { source: "EN", target: "VI", label: "EN → VI" },
  { source: "VI", target: "JA", label: "VI → JA" },
  { source: "VI", target: "ZH", label: "VI → ZH" },
  { source: "EN", target: "FR", label: "EN → FR" },
];

/* ============================================================
   TRANSCRIPT LINE COMPONENT
   ============================================================ */
function TranscriptLine({
  speakerId,
  lang,
  text,
  isActive,
  showLang = true,
}: {
  speakerId: number;
  lang: string;
  text: string;
  isActive?: boolean;
  showLang?: boolean;
}) {
  return (
    <div
      className={`mb-4 animate-transcript ${isActive ? "transcript-line-active" : ""}`}
      style={{ paddingLeft: isActive ? undefined : 0 }}
    >
      <SpeakerPill speakerId={speakerId} lang={lang} showLang={showLang} />
      <p
        className="mt-1.5 text-base leading-relaxed"
        style={{ color: isActive ? "#1e3a8a" : "#0f172a", opacity: isActive ? 1 : 0.9 }}
      >
        {text}
        {isActive && <span className="ml-0.5 animate-cursor-blink" style={{ color: "#1e3a8a" }}>▌</span>}
      </p>
    </div>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function LiveMeetingPage() {
  const [visibleLines, setVisibleLines] = useState<typeof MOCK_TRANSCRIPT>([]);
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [langPair, setLangPair] = useState(LANG_PAIRS[0]);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);

  isPausedRef.current = isPaused;

  /* Timer */
  useEffect(() => {
    const id = setInterval(() => {
      if (!isPausedRef.current) setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  /* Auto-scroll */
  const scrollToBottom = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  };

  /* Feed transcript lines */
  useEffect(() => {
    const timeouts = MOCK_TRANSCRIPT.map((line) =>
      setTimeout(() => {
        if (!isPausedRef.current) {
          setActiveLine(line.id);
          setVisibleLines((prev) => [...prev, line]);
          setTimeout(() => {
            setActiveLine(null);
            scrollToBottom(leftRef);
            scrollToBottom(rightRef);
          }, 2000);
        }
      }, line.delay)
    );
    timeoutRefs.current = timeouts;
    return () => timeouts.forEach(clearTimeout);
  }, []);

  /* Export handler */
  const handleExport = (format: string) => {
    setShowExportDropdown(false);
    setToastMsg(`Đang xuất file ${format}...`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  /* Toast */
  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden">
      {/* ===== TOPBAR ===== */}
      <header
        className="flex-shrink-0 flex items-center justify-between px-6 h-14"
        style={{ borderBottom: "1px solid #e2e8f0" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-xl">🍍</span>
          <span className="font-bold text-base" style={{ color: "#1e3a8a" }}>
            Mít-Translate
          </span>
        </div>

        {/* Meeting title */}
        <div className="hidden md:flex flex-col items-center">
          <p className="text-sm font-semibold" style={{ color: "#0f172a" }}>
            Q2 Planning Meeting
          </p>
          <p className="text-xs text-slate-400">20/06/2026 · 5 người tham dự</p>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Mic toggle */}
          <button
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isMicOn ? "" : "opacity-50"}`}
            style={{
              background: isMicOn ? "#dbeafe" : "#fee2e2",
              color: isMicOn ? "#1e3a8a" : "#ef4444",
            }}
            onClick={() => {
              setIsMicOn(!isMicOn);
              showToast(isMicOn ? "Microphone đã tắt" : "Microphone đã bật");
            }}
          >
            {isMicOn ? <Mic size={15} /> : <MicOff size={15} />}
          </button>

          <StatusBadge status="live" />
          <span className="font-mono text-sm font-semibold" style={{ color: "#1e3a8a" }}>
            {fmtTime(elapsed)}
          </span>
        </div>
      </header>

      {/* ===== MAIN PANELS ===== */}
      <div className="flex-1 flex gap-4 p-4 overflow-hidden min-h-0">
        {/* LEFT — Original Transcript */}
        <div
          className="flex-1 flex flex-col panel-card overflow-hidden"
          style={{ minWidth: 0 }}
        >
          <div className="px-6 pt-5 pb-3 flex-shrink-0" style={{ borderBottom: "1px solid #f1f5f9" }}>
            <p className="panel-title">Original Transcript</p>
          </div>
          <div
            ref={leftRef}
            className="flex-1 transcript-area px-6 py-4 overflow-y-auto"
          >
            {visibleLines.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                  style={{ background: "#dbeafe" }}>
                  <Mic size={22} style={{ color: "#1e3a8a" }} />
                </div>
                <p className="text-sm font-medium" style={{ color: "#1e3a8a" }}>Đang lắng nghe...</p>
                <p className="text-xs text-slate-400 mt-1">Transcript sẽ xuất hiện ở đây</p>
              </div>
            )}
            {visibleLines.map((line) => (
              <TranscriptLine
                key={line.id}
                speakerId={line.speakerId}
                lang={line.lang}
                text={line.original}
                isActive={activeLine === line.id}
                showLang={true}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — Translated Subtitles */}
        <div
          className="flex-1 flex flex-col panel-card overflow-hidden"
          style={{ minWidth: 0 }}
        >
          <div className="px-6 pt-5 pb-3 flex-shrink-0" style={{ borderBottom: "1px solid #f1f5f9" }}>
            <p className="panel-title">
              {langPair.target === "EN" ? "English" : langPair.target === "VI" ? "Tiếng Việt" : langPair.target} Subtitles
            </p>
          </div>
          <div
            ref={rightRef}
            className="flex-1 transcript-area px-6 py-4 overflow-y-auto"
          >
            {visibleLines.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                  style={{ background: "#d1fae5" }}>
                  <span className="text-lg">🌐</span>
                </div>
                <p className="text-sm font-medium" style={{ color: "#065f46" }}>Chờ transcript...</p>
                <p className="text-xs text-slate-400 mt-1">Bản dịch sẽ xuất hiện ở đây</p>
              </div>
            )}
            {visibleLines.map((line) => (
              <TranscriptLine
                key={line.id}
                speakerId={line.speakerId}
                lang={line.lang}
                text={line.translated}
                isActive={activeLine === line.id}
                showLang={false}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ===== CONTROL BAR ===== */}
      <div className="flex-shrink-0 flex items-center justify-center pb-5 pt-2 px-6">
        <div className="control-bar flex items-center gap-6 px-7 py-3">
          {/* Language Selector */}
          <div className="relative">
            <button
              className="dropdown-trigger gap-2"
              onClick={() => {
                setShowLangDropdown(!showLangDropdown);
                setShowExportDropdown(false);
              }}
            >
              <span className="font-semibold">{langPair.label}</span>
              <ChevronDown size={14} />
            </button>
            {showLangDropdown && (
              <div
                className="absolute bottom-full mb-2 left-0 rounded-xl overflow-hidden z-50"
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
                  minWidth: 140,
                }}
              >
                {LANG_PAIRS.map((pair) => (
                  <button
                    key={pair.label}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium transition-colors hover:bg-slate-50"
                    style={{ color: langPair.label === pair.label ? "#1e3a8a" : "#475569" }}
                    onClick={() => {
                      setLangPair(pair);
                      setShowLangDropdown(false);
                    }}
                  >
                    {pair.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pause / Resume */}
          <button
            className="btn-icon flex items-center justify-center"
            onClick={() => {
              setIsPaused(!isPaused);
              showToast(isPaused ? "Đã tiếp tục ghi" : "Đã tạm dừng ghi");
            }}
            title={isPaused ? "Tiếp tục" : "Tạm dừng"}
          >
            {isPaused ? <Play size={20} fill="white" /> : <Pause size={20} />}
          </button>

          {/* Export */}
          <div className="relative">
            <button
              className="flex flex-col items-center gap-1 btn-ghost px-3 py-2 rounded-xl"
              onClick={() => {
                setShowExportDropdown(!showExportDropdown);
                setShowLangDropdown(false);
              }}
            >
              <Download size={18} style={{ color: "#1e3a8a" }} />
              <span className="text-xs font-semibold" style={{ color: "#1e3a8a" }}>Export</span>
            </button>
            {showExportDropdown && (
              <div
                className="absolute bottom-full mb-2 right-0 rounded-xl overflow-hidden z-50"
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
                  minWidth: 160,
                }}
              >
                {[
                  { label: "📄 PDF Report", fmt: "PDF" },
                  { label: "📝 Word (.docx)", fmt: "DOCX" },
                  { label: "💬 SRT Subtitle", fmt: "SRT" },
                  { label: "📋 Plain Text", fmt: "TXT" },
                ].map(({ label, fmt }) => (
                  <button
                    key={fmt}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-slate-50 text-slate-600 transition-colors"
                    onClick={() => handleExport(fmt)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showLangDropdown || showExportDropdown) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setShowLangDropdown(false); setShowExportDropdown(false); }}
        />
      )}

      {/* Toast */}
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
