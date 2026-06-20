"use client";

import {
  useState, useEffect, useRef, useCallback,
} from "react";
import { useRouter } from "next/navigation";
import {
  Mic, MicOff, Video, VideoOff, Phone, Monitor,
  MessageSquare, X, ChevronDown, Download,
  Users, Maximize2, Minimize2, Settings, Wifi, WifiOff,
  CameraOff, AlertCircle, RefreshCw,
} from "lucide-react";
import { SpeakerPill } from "@/components/SpeakerPill";
import { StatusBadge } from "@/components/StatusBadge";

/* ============================================================
   MOCK DATA
   ============================================================ */
const MOCK_PARTICIPANTS = [
  { id: 1, name: "Alice Nguyễn", initials: "AN", color: "#1e3a8a", bg: "#dbeafe" },
  { id: 2, name: "Bob Trần",     initials: "BT", color: "#065f46", bg: "#d1fae5" },
  { id: 3, name: "Charlie Lê",  initials: "CL", color: "#92400e", bg: "#fef3c7" },
];

const MOCK_LINES: Array<{
  id: number; speakerId: number; lang: string;
  original: string; translated: string; delay: number; participantId: number;
}> = [
  { id: 1,  speakerId: 0, lang: "VI", participantId: 1, original: "Chào mọi người, mình bắt đầu cuộc họp nhé.", translated: "Hello everyone, let's start the meeting.", delay: 2000 },
  { id: 2,  speakerId: 1, lang: "EN", participantId: 2, original: "Hello! I'm ready. Can everyone hear me?", translated: "Xin chào! Tôi đã sẵn sàng. Mọi người nghe thấy tôi không?", delay: 5000 },
  { id: 3,  speakerId: 2, lang: "VI", participantId: 3, original: "Nghe rõ rồi. Chúng ta bắt đầu với agenda đầu tiên.", translated: "Heard clearly. Let's start with the first agenda item.", delay: 8500 },
  { id: 4,  speakerId: 0, lang: "VI", participantId: 1, original: "Q2 revenue tăng 23% so với cùng kỳ. Rất tốt.", translated: "Q2 revenue grew 23% year-over-year. Very good.", delay: 12000 },
  { id: 5,  speakerId: 1, lang: "EN", participantId: 2, original: "That's impressive! What drove the growth mainly?", translated: "Ấn tượng! Điều gì chủ yếu thúc đẩy tăng trưởng?", delay: 16000 },
  { id: 6,  speakerId: 2, lang: "VI", participantId: 3, original: "Chiến dịch digital marketing Q2 mang lại 60% revenue mới.", translated: "The Q2 digital marketing campaign brought 60% of new revenue.", delay: 20000 },
  { id: 7,  speakerId: 0, lang: "VI", participantId: 1, original: "Tốt. Kế hoạch Q3 cần tăng ngân sách marketing lên 500M.", translated: "Good. The Q3 plan needs to increase the marketing budget to 500M.", delay: 24000 },
  { id: 8,  speakerId: 1, lang: "EN", participantId: 2, original: "I'll prepare the financial breakdown by end of week.", translated: "Tôi sẽ chuẩn bị bảng phân tích tài chính trước cuối tuần.", delay: 28000 },
  { id: 9,  speakerId: 2, lang: "VI", participantId: 3, original: "Họp tiếp theo là thứ Sáu lúc 9 giờ sáng.", translated: "The next meeting is Friday at 9 AM.", delay: 32000 },
  { id: 10, speakerId: 0, lang: "VI", participantId: 1, original: "Đồng ý. Cảm ơn mọi người.", translated: "Agreed. Thank you everyone.", delay: 36000 },
];

const LANG_PAIRS = [
  { label: "VI → EN", source: "VI", target: "EN" },
  { label: "EN → VI", source: "EN", target: "VI" },
  { label: "VI → JA", source: "VI", target: "JA" },
  { label: "VI → ZH", source: "VI", target: "ZH" },
];

type CamStatus = "loading" | "active" | "denied" | "unavailable";

/* ============================================================
   CAMERA PERMISSION BANNER
   ============================================================ */
function CameraBanner({ status, onRetry }: { status: CamStatus; onRetry: () => void }) {
  if (status === "loading" || status === "active") return null;

  return (
    <div
      className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-3 rounded-xl max-w-md text-sm"
      style={{ background: "#1e293b", border: "1px solid rgba(239,68,68,0.4)", color: "#fca5a5" }}
    >
      <AlertCircle size={16} className="flex-shrink-0" />
      <span>
        {status === "denied"
          ? "Camera bị từ chối. Nhấn vào 🔒 trên thanh địa chỉ → Cho phép camera."
          : "Thiết bị không có camera hoặc trình duyệt không hỗ trợ."}
      </span>
      {status === "denied" && (
        <button
          onClick={onRetry}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold flex-shrink-0 transition-all hover:bg-white/10"
          style={{ background: "rgba(239,68,68,0.3)" }}
        >
          <RefreshCw size={12} /> Thử lại
        </button>
      )}
    </div>
  );
}

/* ============================================================
   PARTICIPANT TILE
   ============================================================ */
function ParticipantTile({
  name, initials, bg, color, isSpeaking,
}: {
  name: string; initials: string; bg: string; color: string; isSpeaking?: boolean;
}) {
  return (
    <div
      className="relative flex-1 rounded-2xl overflow-hidden flex items-center justify-center"
      style={{
        background: "#0f172a",
        minHeight: 140,
        border: isSpeaking ? `2px solid ${color}` : "2px solid rgba(255,255,255,0.06)",
        transition: "border-color 0.25s ease",
      }}
    >
      <div className="flex flex-col items-center gap-2">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold"
          style={{ background: bg, color }}
        >
          {initials}
        </div>
        <p className="text-xs text-slate-500">{name}</p>
      </div>

      {/* Name tag */}
      <div
        className="absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded-lg"
        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
      >
        {isSpeaking && (
          <div className="flex gap-0.5 items-end">
            {[4, 8, 6].map((h, i) => (
              <div
                key={i}
                className="w-0.5 rounded-full bg-blue-400"
                style={{ height: h, animation: `live-pulse ${0.5 + i * 0.15}s ease-in-out infinite` }}
              />
            ))}
          </div>
        )}
        <span className="text-white text-xs font-medium">{name}</span>
      </div>

      {isSpeaking && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: `inset 0 0 0 2px ${color}80` }}
        />
      )}
    </div>
  );
}

/* ============================================================
   TRANSCRIPT PANEL
   ============================================================ */
function TranscriptPanel({
  lines, activeLine, langPair, onClose,
}: {
  lines: typeof MOCK_LINES;
  activeLine: number | null;
  langPair: typeof LANG_PAIRS[0];
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [lines]);

  return (
    <div
      className="flex flex-col flex-shrink-0"
      style={{ width: 340, background: "#fff", borderLeft: "1px solid #e2e8f0" }}
    >
      <div
        className="flex items-center justify-between px-4 py-3 flex-shrink-0"
        style={{ borderBottom: "1px solid #e2e8f0" }}
      >
        <div>
          <p className="font-semibold text-sm" style={{ color: "#0f172a" }}>Transcript & Dịch</p>
          <p className="text-xs text-slate-400 mt-0.5">{langPair.label}</p>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors"
        >
          <X size={14} className="text-slate-400" />
        </button>
      </div>

      <div ref={ref} className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {lines.length === 0 && (
          <div className="flex flex-col items-center justify-center text-center py-10">
            <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ background: "#dbeafe" }}>
              <MessageSquare size={16} style={{ color: "#1e3a8a" }} />
            </div>
            <p className="text-sm font-medium" style={{ color: "#1e3a8a" }}>Chờ cuộc trò chuyện...</p>
            <p className="text-xs text-slate-400 mt-1">Transcript xuất hiện ở đây</p>
          </div>
        )}

        {lines.map((line) => {
          const isActive = activeLine === line.id;
          return (
            <div key={line.id} className="animate-transcript">
              <div className="flex items-center gap-2 mb-1">
                <SpeakerPill speakerId={line.speakerId} lang={line.lang} showLang />
              </div>
              <p className="text-sm leading-relaxed mb-1.5 pl-1" style={{ color: isActive ? "#1e3a8a" : "#374151" }}>
                {line.original}
                {isActive && <span className="ml-0.5 animate-cursor-blink" style={{ color: "#1e3a8a" }}>▌</span>}
              </p>
              <div
                className="pl-3 py-1.5 text-xs leading-relaxed rounded-r-lg"
                style={{ borderLeft: "2px solid #bfdbfe", color: "#64748b" }}
              >
                🌐 {line.translated}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   SUBTITLE OVERLAY
   ============================================================ */
function SubtitleOverlay({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 max-w-xl text-center px-4 pointer-events-none">
      <div
        className="inline-block px-4 py-2.5 rounded-xl text-white text-sm font-medium leading-relaxed animate-fade-in"
        style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      >
        {text}
      </div>
    </div>
  );
}

/* ============================================================
   CONTROL BUTTON (helper)
   ============================================================ */
function CtrlBtn({
  onClick, title, active, danger, children,
}: {
  onClick?: () => void; title?: string;
  active?: boolean; danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="w-12 h-12 rounded-full flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95"
      style={{
        background: danger
          ? "linear-gradient(135deg, #ef4444, #dc2626)"
          : active === false
            ? "#ef4444"
            : "rgba(255,255,255,0.12)",
        boxShadow: danger ? "0 4px 14px rgba(239,68,68,0.4)" : undefined,
      }}
    >
      {children}
    </button>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function VideoMeetingPage() {
  const router = useRouter();

  // ── Store stream in a ref so cleanup always has the latest ref ──
  const streamRef     = useRef<MediaStream | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);

  const [camStatus,  setCamStatus]  = useState<CamStatus>("loading");
  const [cameraOn,   setCameraOn]   = useState(true);
  const [micOn,      setMicOn]      = useState(true);

  // UI
  const [showTranscript,   setShowTranscript]   = useState(true);
  const [showSubtitle,     setShowSubtitle]     = useState(true);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showExport,       setShowExport]       = useState(false);
  const [langPair,         setLangPair]         = useState(LANG_PAIRS[0]);
  const [isFullscreen,     setIsFullscreen]     = useState(false);

  // Call
  const [elapsed,    setElapsed]   = useState(0);
  const [callEnded,  setCallEnded] = useState(false);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [toastMsg,   setToastMsg]  = useState<string | null>(null);
  const [network,    setNetwork]   = useState<"good" | "poor">("good");

  // Transcript
  const [visibleLines, setVisibleLines] = useState<typeof MOCK_LINES>([]);
  const [activeLine,   setActiveLine]   = useState<number | null>(null);
  const [subtitleText, setSubtitleText] = useState("");

  /* ─── Request camera ─── */
  const requestCamera = useCallback(async () => {
    setCamStatus("loading");

    // Check API availability (requires secure context or localhost)
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamStatus("unavailable");
      return;
    }

    try {
      // Stop any existing stream first
      streamRef.current?.getTracks().forEach((t) => t.stop());

      const s = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
        audio: true,
      });

      streamRef.current = s;
      setCamStatus("active");

      // Assign to video element — use requestAnimationFrame to ensure element is mounted
      const assignToVideo = () => {
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = s;
        } else {
          requestAnimationFrame(assignToVideo);
        }
      };
      requestAnimationFrame(assignToVideo);

    } catch (err: unknown) {
      const name = (err as { name?: string })?.name ?? "";
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        setCamStatus("denied");
      } else {
        setCamStatus("unavailable");
      }
    }
  }, []);

  /* ─── Init camera once on mount ─── */
  useEffect(() => {
    // Debounce slightly so React StrictMode's double-mount doesn't race
    const t = setTimeout(() => requestCamera(), 150);
    return () => {
      clearTimeout(t);
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ─── Re-attach srcObject whenever camStatus becomes active ─── */
  useEffect(() => {
    if (camStatus === "active" && streamRef.current && localVideoRef.current) {
      localVideoRef.current.srcObject = streamRef.current;
    }
  }, [camStatus]);

  /* ─── Toggle camera track ─── */
  useEffect(() => {
    streamRef.current?.getVideoTracks().forEach((t) => { t.enabled = cameraOn; });
  }, [cameraOn]);

  /* ─── Toggle mic track ─── */
  useEffect(() => {
    streamRef.current?.getAudioTracks().forEach((t) => { t.enabled = micOn; });
  }, [micOn]);

  /* ─── Timer ─── */
  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const fmtTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  /* ─── Network simulation ─── */
  useEffect(() => {
    const id = setInterval(() => setNetwork(Math.random() > 0.12 ? "good" : "poor"), 6000);
    return () => clearInterval(id);
  }, []);

  /* ─── Transcript simulation ─── */
  useEffect(() => {
    const timeouts = MOCK_LINES.map((line) =>
      setTimeout(() => {
        setSpeakingId(line.participantId);
        setActiveLine(line.id);
        setSubtitleText(line.translated);
        setVisibleLines((prev) => {
          if (prev.find((l) => l.id === line.id)) return prev;
          return [...prev, line];
        });
        setTimeout(() => {
          setSpeakingId(null);
          setActiveLine(null);
          setSubtitleText("");
        }, 3500);
      }, line.delay)
    );
    return () => timeouts.forEach(clearTimeout);
  }, []);

  /* ─── Toast ─── */
  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  }, []);

  /* ─── End call ─── */
  const handleEndCall = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setCallEnded(true);
    setTimeout(() => router.push("/meetings/meet-001"), 1800);
  }, [router]);

  const handleExport = (fmt: string) => {
    setShowExport(false);
    showToast(`Đang xuất ${fmt}...`);
  };

  /* ─── End-call screen ─── */
  if (callEnded) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-5 animate-fade-in">
        <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "#d1fae5" }}>
          <Phone size={32} style={{ color: "#065f46" }} />
        </div>
        <h2 className="text-2xl font-bold" style={{ color: "#0f172a" }}>Cuộc họp đã kết thúc</h2>
        <p className="text-slate-500 text-sm">Đang tạo báo cáo tóm tắt...</p>
        <div className="flex items-center gap-2 text-sm" style={{ color: "#1e3a8a" }}>
          <div className="w-4 h-4 border-2 border-blue-800 border-t-transparent rounded-full animate-spin-slow" />
          Xử lý AI summary
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden" style={{ userSelect: "none" }}>

      {/* ===== TOP BAR ===== */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-5 py-0 z-20"
        style={{
          height: 56,
          background: "rgba(15,23,42,0.97)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="text-base">🍍</span>
          <span className="font-bold text-sm text-white">Mít-Translate</span>
          <span className="text-slate-600 hidden md:block">·</span>
          <span className="text-slate-400 text-sm hidden md:block">Q2 Planning Meeting</span>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge status="live" />
          <span className="font-mono text-sm text-white">{fmtTime(elapsed)}</span>
          <span
            className="flex items-center gap-1 text-xs font-medium"
            style={{ color: network === "good" ? "#34d399" : "#fbbf24" }}
          >
            {network === "good" ? <><Wifi size={11} /> Tốt</> : <><WifiOff size={11} /> Kém</>}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Language selector */}
          <div className="relative">
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium"
              style={{ background: "rgba(255,255,255,0.08)", color: "#93c5fd" }}
              onClick={() => setShowLangDropdown(!showLangDropdown)}
            >
              🌐 {langPair.label} <ChevronDown size={12} />
            </button>
            {showLangDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowLangDropdown(false)} />
                <div
                  className="absolute top-full mt-1 right-0 rounded-xl overflow-hidden z-50"
                  style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", minWidth: 148 }}
                >
                  {LANG_PAIRS.map((p) => (
                    <button
                      key={p.label}
                      className="w-full text-left px-4 py-2.5 text-sm"
                      style={{
                        color: langPair.label === p.label ? "#93c5fd" : "#94a3b8",
                        fontWeight: langPair.label === p.label ? 600 : 400,
                        background: "transparent",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      onClick={() => { setLangPair(p); setShowLangDropdown(false); }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <Users size={12} /> {MOCK_PARTICIPANTS.length + 1}
          </div>

          <button
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.06)", color: "#64748b" }}
          >
            <Settings size={14} />
          </button>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="flex-1 flex overflow-hidden min-h-0">

        {/* ─── VIDEO GRID ─── */}
        <div className="flex-1 relative flex flex-col p-3 gap-3 min-w-0 overflow-hidden">

          {/* Camera permission banner */}
          <CameraBanner status={camStatus} onRetry={requestCamera} />

          {/* Subtitle overlay */}
          {showSubtitle && <SubtitleOverlay text={subtitleText} />}

          {/* Remote participant tiles */}
          <div className="flex-1 flex gap-3 min-h-0">
            {MOCK_PARTICIPANTS.map((p) => (
              <ParticipantTile
                key={p.id}
                name={p.name}
                initials={p.initials}
                bg={p.bg}
                color={p.color}
                isSpeaking={speakingId === p.id}
              />
            ))}
          </div>

          {/* Local PiP */}
          <div
            className="absolute right-6 top-6 rounded-xl overflow-hidden z-10"
            style={{
              width: 172,
              height: 110,
              border: "2px solid rgba(255,255,255,0.18)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
              background: "#1e293b",
            }}
          >
            {/* Video element always rendered — srcObject assigned via ref */}
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
              style={{
                transform: "scaleX(-1)",
                display: camStatus === "active" && cameraOn ? "block" : "none",
              }}
            />

            {/* Fallback when no camera or camera off */}
            {(camStatus !== "active" || !cameraOn) && (
              <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 absolute inset-0">
                {camStatus === "loading" ? (
                  <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin-slow" />
                ) : !cameraOn ? (
                  <CameraOff size={20} className="text-slate-500" />
                ) : (
                  <AlertCircle size={18} className="text-red-400" />
                )}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ background: "#1e3a8a", color: "white" }}
                >
                  U
                </div>
              </div>
            )}

            {/* Name label */}
            <div
              className="absolute bottom-1.5 left-2 px-1.5 py-0.5 rounded text-xs text-white font-medium"
              style={{ background: "rgba(0,0,0,0.65)" }}
            >
              Bạn {!micOn && "🔇"}
            </div>
          </div>
        </div>

        {/* ─── TRANSCRIPT PANEL ─── */}
        {showTranscript && (
          <TranscriptPanel
            lines={visibleLines}
            activeLine={activeLine}
            langPair={langPair}
            onClose={() => setShowTranscript(false)}
          />
        )}
      </div>

      {/* ===== CONTROL BAR ===== */}
      <div
        className="flex-shrink-0 flex items-center justify-between z-20"
        style={{
          minHeight: 80,
          paddingInline: 32,
          background: "rgba(15,23,42,0.97)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {/* Left — toggles */}
        <div className="flex items-center gap-2">
          {/* Subtitle */}
          <button
            onClick={() => setShowSubtitle(!showSubtitle)}
            title="Phụ đề"
            className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all"
            style={{
              background: showSubtitle ? "rgba(30,58,138,0.45)" : "rgba(255,255,255,0.07)",
              color: showSubtitle ? "#93c5fd" : "#64748b",
            }}
          >
            <span className="text-sm font-bold">CC</span>
            <span className="text-xs">Phụ đề</span>
          </button>

          {/* Transcript */}
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            title="Transcript"
            className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all"
            style={{
              background: showTranscript ? "rgba(30,58,138,0.45)" : "rgba(255,255,255,0.07)",
              color: showTranscript ? "#93c5fd" : "#64748b",
            }}
          >
            <MessageSquare size={17} />
            <span className="text-xs">Chat</span>
          </button>

          {/* Export dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowExport(!showExport)}
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all"
              style={{ background: "rgba(255,255,255,0.07)", color: "#64748b" }}
            >
              <Download size={17} />
              <span className="text-xs">Export</span>
            </button>
            {showExport && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowExport(false)} />
                <div
                  className="absolute bottom-full mb-2 left-0 rounded-xl overflow-hidden z-50"
                  style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", minWidth: 180 }}
                >
                  {["📄 PDF Report", "📝 Word (.docx)", "💬 SRT Subtitle", "📋 Plain Text"].map((item) => (
                    <button
                      key={item}
                      className="w-full text-left px-4 py-2.5 text-sm text-slate-300"
                      style={{ background: "transparent" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      onClick={() => handleExport(item.split(" ")[1])}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Center — primary controls */}
        <div className="flex items-center gap-3">
          <CtrlBtn
            title={micOn ? "Tắt mic" : "Bật mic"}
            active={micOn}
            onClick={() => { setMicOn((v) => !v); showToast(micOn ? "Tắt microphone" : "Bật microphone"); }}
          >
            {micOn ? <Mic size={20} /> : <MicOff size={20} />}
          </CtrlBtn>

          <CtrlBtn
            title={cameraOn ? "Tắt camera" : "Bật camera"}
            active={cameraOn}
            onClick={() => { setCameraOn((v) => !v); showToast(cameraOn ? "Tắt camera" : "Bật camera"); }}
          >
            {cameraOn ? <Video size={20} /> : <VideoOff size={20} />}
          </CtrlBtn>

          {/* END CALL */}
          <button
            onClick={handleEndCall}
            title="Kết thúc"
            className="flex items-center justify-center w-14 h-14 rounded-full text-white transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #ef4444, #dc2626)",
              boxShadow: "0 4px 16px rgba(239,68,68,0.45)",
            }}
          >
            <Phone size={22} style={{ transform: "rotate(135deg)" }} />
          </button>

          <CtrlBtn
            title="Chia sẻ màn hình"
            onClick={() => showToast("Chia sẻ màn hình đang phát triển")}
          >
            <Monitor size={20} />
          </CtrlBtn>

          <CtrlBtn
            title={isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
            onClick={() => { setIsFullscreen((v) => !v); }}
          >
            {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
          </CtrlBtn>
        </div>

        {/* Right — stats */}
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-xs text-slate-500 mb-0.5">Transcript</p>
            <p className="text-sm font-bold text-white">{visibleLines.length} dòng</p>
          </div>
          <div className="w-px h-7" style={{ background: "rgba(255,255,255,0.08)" }} />
          <div className="text-center">
            <p className="text-xs text-slate-500 mb-0.5">Ngôn ngữ</p>
            <p className="text-sm font-bold" style={{ color: "#93c5fd" }}>{langPair.label}</p>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toastMsg && (
        <div
          className="fixed bottom-24 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full text-white text-sm font-semibold z-50"
          style={{
            background: "rgba(15,23,42,0.95)",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            animation: "slide-up 0.2s ease",
          }}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
