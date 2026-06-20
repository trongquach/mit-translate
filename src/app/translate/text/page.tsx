"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Topbar } from "@/components/Topbar";
import {
  ArrowLeftRight,
  Copy,
  Trash2,
  Download,
  ChevronDown,
  Loader2,
  CheckCircle,
} from "lucide-react";

/* ============================================================
   DATA
   ============================================================ */
const LANGUAGES = [
  { code: "VI", name: "Tiếng Việt", flag: "🇻🇳" },
  { code: "EN", name: "English",    flag: "🇬🇧" },
  { code: "JA", name: "日本語",      flag: "🇯🇵" },
  { code: "ZH", name: "中文",        flag: "🇨🇳" },
  { code: "KO", name: "한국어",      flag: "🇰🇷" },
  { code: "FR", name: "Français",   flag: "🇫🇷" },
  { code: "DE", name: "Deutsch",    flag: "🇩🇪" },
  { code: "ES", name: "Español",    flag: "🇪🇸" },
  { code: "TH", name: "ภาษาไทย",   flag: "🇹🇭" },
  { code: "ID", name: "Bahasa",     flag: "🇮🇩" },
];

const DOMAINS = [
  { value: "general",   label: "Tổng quát" },
  { value: "medical",   label: "Y tế" },
  { value: "legal",     label: "Pháp lý" },
  { value: "technical", label: "Kỹ thuật" },
  { value: "financial", label: "Tài chính" },
  { value: "marketing", label: "Marketing" },
];

/* Mock translations */
const MOCK_TRANSLATIONS: Record<string, string> = {
  "VI-EN": "This is a sample translation from Vietnamese to English. The AI model processes your text with high accuracy, understanding context and domain-specific terminology.",
  "EN-VI": "Đây là bản dịch mẫu từ tiếng Anh sang tiếng Việt. Mô hình AI xử lý văn bản của bạn với độ chính xác cao, hiểu ngữ cảnh và thuật ngữ chuyên ngành.",
  "VI-JA": "これはベトナム語から日本語へのサンプル翻訳です。AIモデルが高精度でテキストを処理します。",
  "VI-ZH": "这是从越南语到中文的示例翻译。AI模型以高精度处理您的文本。",
  "DEFAULT": "Translation appears here. The AI processes your text in real-time with domain awareness.",
};

/* ============================================================
   LANGUAGE DROPDOWN
   ============================================================ */
function LangDropdown({
  selected,
  onChange,
  exclude,
}: {
  selected: typeof LANGUAGES[0];
  onChange: (l: typeof LANGUAGES[0]) => void;
  exclude?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        className="dropdown-trigger gap-2 font-semibold"
        onClick={() => setOpen(!open)}
      >
        <span>{selected.flag}</span>
        <span style={{ color: "#1e3a8a" }}>{selected.name}</span>
        <ChevronDown size={14} style={{ color: "#1e3a8a" }} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            className="absolute top-full mt-1 left-0 rounded-xl overflow-y-auto z-50"
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
              minWidth: 180,
              maxHeight: 280,
            }}
          >
            {LANGUAGES.filter((l) => l.code !== exclude).map((lang) => (
              <button
                key={lang.code}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left hover:bg-slate-50 transition-colors"
                style={{ color: lang.code === selected.code ? "#1e3a8a" : "#475569", fontWeight: lang.code === selected.code ? 600 : 400 }}
                onClick={() => { onChange(lang); setOpen(false); }}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
                {lang.code === selected.code && <CheckCircle size={13} className="ml-auto" style={{ color: "#1e3a8a" }} />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function TranslateTextPage() {
  const [sourceLang, setSourceLang] = useState(LANGUAGES[0]);
  const [targetLang, setTargetLang] = useState(LANGUAGES[1]);
  const [domain, setDomain] = useState(DOMAINS[0]);
  const [showDomain, setShowDomain] = useState(false);
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [quality, setQuality] = useState(0);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const MAX_CHARS = 10000;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  /* Mock translate with debounce */
  const translate = useCallback(
    (text: string, from: string, to: string) => {
      if (!text.trim()) { setTranslatedText(""); setQuality(0); return; }
      setIsTranslating(true);
      setQuality(0);
      clearTimeout(debounceRef.current!);
      debounceRef.current = setTimeout(async () => {
        await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
        const key = `${from}-${to}`;
        const result = MOCK_TRANSLATIONS[key] || MOCK_TRANSLATIONS["DEFAULT"];
        setTranslatedText(result);
        setQuality(Math.floor(88 + Math.random() * 12));
        setIsTranslating(false);
      }, 500);
    },
    []
  );

  useEffect(() => {
    translate(sourceText, sourceLang.code, targetLang.code);
  }, [sourceText, sourceLang, targetLang, translate]);

  const swapLanguages = () => {
    const tmp = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(tmp);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const copyTranslation = () => {
    if (!translatedText) return;
    navigator.clipboard.writeText(translatedText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast("Đã sao chép vào clipboard");
  };

  const clearAll = () => {
    setSourceText("");
    setTranslatedText("");
    setQuality(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Topbar />

      {/* ===== LANGUAGE BAR ===== */}
      <div
        className="flex items-center gap-3 px-6 py-3 flex-wrap"
        style={{ borderBottom: "1px solid #e2e8f0", background: "#f8fafc" }}
      >
        <LangDropdown selected={sourceLang} onChange={setSourceLang} exclude={targetLang.code} />

        {/* Swap */}
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: "#dbeafe", color: "#1e3a8a" }}
          onClick={swapLanguages}
          title="Hoán đổi ngôn ngữ"
        >
          <ArrowLeftRight size={15} />
        </button>

        <LangDropdown selected={targetLang} onChange={setTargetLang} exclude={sourceLang.code} />

        <div className="ml-auto relative">
          <button
            className="dropdown-trigger text-sm"
            onClick={() => setShowDomain(!showDomain)}
          >
            🏷️ {domain.label} <ChevronDown size={12} />
          </button>
          {showDomain && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowDomain(false)} />
              <div
                className="absolute top-full mt-1 right-0 rounded-xl overflow-hidden z-50"
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
                  minWidth: 160,
                }}
              >
                {DOMAINS.map((d) => (
                  <button
                    key={d.value}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 transition-colors"
                    style={{ color: d.value === domain.value ? "#1e3a8a" : "#475569", fontWeight: d.value === domain.value ? 600 : 400 }}
                    onClick={() => { setDomain(d); setShowDomain(false); }}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ===== EDITOR AREA ===== */}
      <div className="flex flex-1 divide-x divide-slate-100 min-h-0" style={{ minHeight: "calc(100vh - 160px)" }}>
        {/* SOURCE */}
        <div className="flex-1 flex flex-col min-w-0">
          <textarea
            className="textarea-field flex-1 resize-none"
            placeholder={`Nhập văn bản ${sourceLang.name} vào đây...`}
            value={sourceText}
            maxLength={MAX_CHARS}
            onChange={(e) => setSourceText(e.target.value)}
            style={{ minHeight: 360, padding: "24px" }}
          />
          {/* Source footer */}
          <div
            className="flex items-center justify-between px-6 py-3"
            style={{ borderTop: "1px solid #f1f5f9" }}
          >
            <span className="text-xs text-slate-400">
              {sourceText.length.toLocaleString()} / {MAX_CHARS.toLocaleString()} ký tự
            </span>
            <div className="flex items-center gap-1">
              <button
                className="btn-ghost flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
                onClick={clearAll}
              >
                <Trash2 size={13} /> Xóa
              </button>
            </div>
          </div>
        </div>

        {/* TARGET */}
        <div className="flex-1 flex flex-col min-w-0 relative" style={{ background: "#fafbfc" }}>
          {/* Loading overlay */}
          {isTranslating && (
            <div className="absolute inset-0 flex items-center justify-center z-10" style={{ background: "rgba(248,250,252,0.7)" }}>
              <div className="flex items-center gap-2 text-sm font-medium" style={{ color: "#1e3a8a" }}>
                <Loader2 size={18} className="animate-spin-slow" />
                Đang dịch...
              </div>
            </div>
          )}

          <div className="flex-1 p-6 overflow-y-auto">
            {translatedText ? (
              <p className="text-base leading-relaxed" style={{ color: "#0f172a" }}>
                {translatedText}
              </p>
            ) : (
              <p className="text-base" style={{ color: "#94a3b8" }}>
                Bản dịch sẽ xuất hiện ở đây...
              </p>
            )}
          </div>

          {/* Target footer */}
          <div
            className="flex items-center justify-between px-6 py-3"
            style={{ borderTop: "1px solid #f1f5f9" }}
          >
            {/* Quality */}
            <div className="flex items-center gap-3">
              {quality > 0 && (
                <>
                  <span className="text-xs text-slate-400">Chất lượng</span>
                  <div className="quality-bar-track w-24">
                    <div className="quality-bar-fill" style={{ width: `${quality}%` }} />
                  </div>
                  <span
                    className="text-xs font-bold"
                    style={{ color: quality >= 90 ? "#10b981" : quality >= 75 ? "#f59e0b" : "#ef4444" }}
                  >
                    {quality}/100
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                className="btn-ghost flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
                onClick={copyTranslation}
                disabled={!translatedText}
              >
                {copied ? <CheckCircle size={13} style={{ color: "#10b981" }} /> : <Copy size={13} />}
                {copied ? "Đã sao chép" : "Sao chép"}
              </button>
              <button
                className="btn-ghost flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
                onClick={() => translatedText && showToast("Đang xuất file...")}
                disabled={!translatedText}
              >
                <Download size={13} /> Xuất
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
