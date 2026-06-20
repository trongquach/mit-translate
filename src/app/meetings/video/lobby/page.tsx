"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Mic, MicOff, Video, VideoOff, Users,
  ChevronDown, AlertCircle, CheckCircle, Loader2,
} from "lucide-react";

type CamStatus = "checking" | "ok" | "denied" | "unavailable";
type MicStatus = "checking" | "ok" | "denied" | "unavailable";

const LANG_PAIRS = [
  { label: "VI → EN", value: "vi-en" },
  { label: "EN → VI", value: "en-vi" },
  { label: "VI → JA", value: "vi-ja" },
  { label: "VI → ZH", value: "vi-zh" },
  { label: "EN → FR", value: "en-fr" },
];

const MEETING_TITLES = [
  "Q2 Planning Meeting",
  "Product Review Sprint 13",
  "Weekly Sync — Dev Team",
];

function DeviceRow({
  icon: Icon,
  label,
  status,
  active,
  onToggle,
}: {
  icon: React.ElementType;
  label: string;
  status: CamStatus | MicStatus;
  active: boolean;
  onToggle: () => void;
}) {
  const statusMap = {
    checking:    { icon: Loader2,       color: "#94a3b8", text: "Đang kiểm tra...", spin: true },
    ok:          { icon: CheckCircle,   color: "#10b981", text: "Sẵn sàng",         spin: false },
    denied:      { icon: AlertCircle,   color: "#ef4444", text: "Bị từ chối",       spin: false },
    unavailable: { icon: AlertCircle,   color: "#f59e0b", text: "Không tìm thấy",  spin: false },
  };
  const s = statusMap[status];
  const S = s.icon;

  return (
    <div
      className="flex items-center justify-between p-4 rounded-xl"
      style={{ border: "1px solid #e2e8f0", background: "#fafbfc" }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: active ? "#dbeafe" : "#f1f5f9" }}
        >
          <Icon size={18} style={{ color: active ? "#1e3a8a" : "#94a3b8" }} />
        </div>
        <div>
          <p className="text-sm font-medium" style={{ color: "#0f172a" }}>{label}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <S
              size={12}
              style={{ color: s.color }}
              className={s.spin ? "animate-spin-slow" : ""}
            />
            <span className="text-xs" style={{ color: s.color }}>{s.text}</span>
          </div>
        </div>
      </div>
      <button
        onClick={onToggle}
        className="w-10 h-6 rounded-full relative transition-all flex-shrink-0"
        style={{ background: active ? "#1e3a8a" : "#e2e8f0" }}
      >
        <div
          className="w-4 h-4 rounded-full bg-white absolute top-1 transition-all"
          style={{ left: active ? "calc(100% - 20px)" : 4 }}
        />
      </button>
    </div>
  );
}

export default function VideoLobbyPage() {
  const router = useRouter();
  const videoRef   = useRef<HTMLVideoElement>(null);
  const streamRef  = useRef<MediaStream | null>(null);

  const [camStatus,  setCamStatus]  = useState<CamStatus>("checking");
  const [micStatus,  setMicStatus]  = useState<MicStatus>("checking");
  const [camOn,      setCamOn]      = useState(true);
  const [micOn,      setMicOn]      = useState(true);
  const [langPair,   setLangPair]   = useState(LANG_PAIRS[0]);
  const [showLang,   setShowLang]   = useState(false);
  const [name,       setName]       = useState("Người dùng");
  const [title,      setTitle]      = useState(MEETING_TITLES[0]);
  const [joining,    setJoining]    = useState(false);
  const [volume,     setVolume]     = useState(0); // mic level 0-100

  /* ─── Mic volume animation ─── */
  const analyserRef    = useRef<AnalyserNode | null>(null);
  const animFrameRef   = useRef<number>(0);

  const startVolumeAnalysis = (stream: MediaStream) => {
    try {
      const ctx     = new AudioContext();
      const source  = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        setVolume(Math.min(100, avg * 2.5));
        animFrameRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch { /* ignore */ }
  };

  /* ─── Camera init ─── */
  const initMedia = useCallback(async () => {
    setCamStatus("checking");
    setMicStatus("checking");

    if (!navigator.mediaDevices?.getUserMedia) {
      setCamStatus("unavailable");
      setMicStatus("unavailable");
      return;
    }

    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
        audio: true,
      });
      streamRef.current = s;
      setCamStatus("ok");
      setMicStatus("ok");

      if (videoRef.current) videoRef.current.srcObject = s;
      startVolumeAnalysis(s);
    } catch (err: unknown) {
      const name = (err as { name?: string })?.name ?? "";
      const isDenied = name === "NotAllowedError" || name === "PermissionDeniedError";
      setCamStatus(isDenied ? "denied" : "unavailable");
      setMicStatus(isDenied ? "denied" : "unavailable");
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => initMedia(), 200);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(animFrameRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ─── Toggle camera track ─── */
  useEffect(() => {
    streamRef.current?.getVideoTracks().forEach((t) => { t.enabled = camOn; });
  }, [camOn]);

  /* ─── Toggle mic track ─── */
  useEffect(() => {
    streamRef.current?.getAudioTracks().forEach((t) => { t.enabled = micOn; });
  }, [micOn]);

  /* ─── Join ─── */
  const handleJoin = () => {
    setJoining(true);
    setTimeout(() => router.push("/meetings/video"), 600);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Topbar */}
      <header
        className="flex items-center justify-between h-14 px-6 flex-shrink-0"
        style={{ borderBottom: "1px solid #e2e8f0" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🍍</span>
          <span className="font-bold text-sm" style={{ color: "#1e3a8a" }}>Mít-Translate</span>
        </div>
        <span className="text-sm text-slate-400">Kiểm tra thiết bị trước khi tham gia</span>
        <div className="w-24" />
      </header>

      {/* Main */}
      <div className="flex-1 flex items-start justify-center gap-8 px-8 py-10 max-w-5xl mx-auto w-full">

        {/* ─── LEFT: Camera preview ─── */}
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold mb-1" style={{ color: "#0f172a" }}>
            Chuẩn bị tham gia
          </h1>
          <p className="text-sm text-slate-500 mb-5">{title}</p>

          {/* Camera preview box */}
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              background: "#0f172a",
              aspectRatio: "16/9",
              border: "1px solid #e2e8f0",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            }}
          >
            {/* Video */}
            <video
              ref={videoRef}
              autoPlay playsInline muted
              className="w-full h-full object-cover"
              style={{
                transform: "scaleX(-1)",
                display: camStatus === "ok" && camOn ? "block" : "none",
              }}
            />

            {/* Avatar / error fallback */}
            {(camStatus !== "ok" || !camOn) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl"
                  style={{ background: "#1e3a8a", color: "white" }}
                >
                  {name.charAt(0).toUpperCase()}
                </div>
                <p className="text-sm text-slate-400">
                  {!camOn
                    ? "Camera đã tắt"
                    : camStatus === "denied"
                    ? "Camera bị từ chối — nhấn 🔒 để cho phép"
                    : camStatus === "checking"
                    ? "Đang khởi động camera..."
                    : "Không tìm thấy camera"}
                </p>
                {camStatus === "denied" && (
                  <button
                    className="text-xs font-semibold px-4 py-1.5 rounded-full"
                    style={{ background: "#dbeafe", color: "#1e3a8a" }}
                    onClick={initMedia}
                  >
                    Thử lại
                  </button>
                )}
              </div>
            )}

            {/* Bottom info bar */}
            <div
              className="absolute bottom-3 left-3 right-3 flex items-center justify-between"
            >
              {/* Mic volume bars */}
              <div className="flex items-end gap-0.5 h-5">
                {micOn && micStatus === "ok"
                  ? [...Array(8)].map((_, i) => {
                      const threshold = (i / 7) * 100;
                      const active = volume > threshold;
                      return (
                        <div
                          key={i}
                          className="w-1 rounded-full transition-all"
                          style={{
                            height: 4 + i * 2,
                            background: active ? "#60a5fa" : "rgba(255,255,255,0.2)",
                          }}
                        />
                      );
                    })
                  : (
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <MicOff size={12} /> Mic tắt
                    </div>
                  )}
              </div>

              {/* Camera/mic toggle buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMicOn((v) => !v)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs"
                  style={{ background: micOn ? "rgba(255,255,255,0.15)" : "rgba(239,68,68,0.8)" }}
                >
                  {micOn ? <Mic size={14} /> : <MicOff size={14} />}
                </button>
                <button
                  onClick={() => setCamOn((v) => !v)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                  style={{ background: camOn ? "rgba(255,255,255,0.15)" : "rgba(239,68,68,0.8)" }}
                >
                  {camOn ? <Video size={14} /> : <VideoOff size={14} />}
                </button>
              </div>
            </div>
          </div>

          {/* Name input */}
          <div className="mt-4">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">
              Tên hiển thị
            </label>
            <input
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập tên của bạn..."
              maxLength={50}
            />
          </div>
        </div>

        {/* ─── RIGHT: Settings panel ─── */}
        <div className="w-80 flex-shrink-0">
          <div
            className="rounded-2xl p-6"
            style={{ border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
          >
            {/* Meeting info */}
            <div className="mb-6">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Cuộc họp</p>
              <p className="font-semibold text-base" style={{ color: "#0f172a" }}>{title}</p>
              <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-400">
                <Users size={12} />
                <span>3 người đang chờ</span>
              </div>
            </div>

            {/* Device status */}
            <div className="mb-6 space-y-3">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Thiết bị</p>
              <DeviceRow
                icon={Video}
                label="Camera"
                status={camStatus}
                active={camOn}
                onToggle={() => setCamOn((v) => !v)}
              />
              <DeviceRow
                icon={Mic}
                label="Microphone"
                status={micStatus}
                active={micOn}
                onToggle={() => setMicOn((v) => !v)}
              />
            </div>

            {/* Language selector */}
            <div className="mb-8">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Ngôn ngữ dịch</p>
              <div className="relative">
                <button
                  className="dropdown-trigger w-full justify-between"
                  onClick={() => setShowLang(!showLang)}
                >
                  <span className="font-semibold" style={{ color: "#1e3a8a" }}>🌐 {langPair.label}</span>
                  <ChevronDown size={14} style={{ color: "#1e3a8a" }} />
                </button>
                {showLang && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowLang(false)} />
                    <div
                      className="absolute top-full mt-1 left-0 right-0 rounded-xl overflow-hidden z-50"
                      style={{
                        background: "white",
                        border: "1px solid #e2e8f0",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                      }}
                    >
                      {LANG_PAIRS.map((p) => (
                        <button
                          key={p.value}
                          className="w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-slate-50 transition-colors"
                          style={{ color: langPair.value === p.value ? "#1e3a8a" : "#475569" }}
                          onClick={() => { setLangPair(p); setShowLang(false); }}
                        >
                          {p.label}
                          {langPair.value === p.value && (
                            <CheckCircle size={14} style={{ color: "#1e3a8a" }} />
                          )}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Phụ đề & transcript sẽ dịch theo cặp ngôn ngữ này
              </p>
            </div>

            {/* Join button */}
            <button
              onClick={handleJoin}
              disabled={joining}
              className="w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
              style={{
                background: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
                boxShadow: "0 4px 14px rgba(30,58,138,0.35)",
              }}
            >
              {joining ? (
                <>
                  <Loader2 size={18} className="animate-spin-slow" />
                  Đang tham gia...
                </>
              ) : (
                <>
                  🎥 Tham gia ngay
                </>
              )}
            </button>

            <p className="text-center text-xs text-slate-400 mt-3">
              Bạn sẽ dùng camera &amp; micro để tham gia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
