import { clsx } from "clsx";

const SPEAKER_COLORS = [
  { bg: "#dbeafe", fg: "#1e3a8a" },
  { bg: "#d1fae5", fg: "#065f46" },
  { bg: "#fef3c7", fg: "#92400e" },
  { bg: "#fce7f3", fg: "#9d174d" },
  { bg: "#ede9fe", fg: "#5b21b6" },
  { bg: "#ffedd5", fg: "#9a3412" },
];

interface SpeakerPillProps {
  speakerId: number;
  lang?: string;
  showLang?: boolean;
  className?: string;
}

export function SpeakerPill({ speakerId, lang, showLang = true, className }: SpeakerPillProps) {
  const color = SPEAKER_COLORS[speakerId % SPEAKER_COLORS.length];
  return (
    <span
      className={clsx("inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold", className)}
      style={{ backgroundColor: color.bg, color: color.fg }}
    >
      <span>Speaker {speakerId}</span>
      {showLang && lang && (
        <>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>{lang}</span>
        </>
      )}
    </span>
  );
}
