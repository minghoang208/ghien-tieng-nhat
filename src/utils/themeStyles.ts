import { TopicThemeKey } from "../types";

export interface TopicThemeStyle {
  /** Soft pastel card/stage gradient */
  gradient: string;
  /** Subtle border around cards */
  border: string;
  /** Accent text color */
  accentText: string;
  /** Progress bar fill color */
  accentBg: string;
  /** SVG watermark stroke/fill tint */
  patternTint: string;
}

export const TOPIC_THEMES: Record<TopicThemeKey, TopicThemeStyle> = {
  sky: {
    gradient: "from-[#EAF2FF] via-[#E1EEFF] to-[#D4E6FF]",
    border: "border-[#C4DCFF]",
    accentText: "text-sky-700",
    accentBg: "bg-sky-500",
    patternTint: "#3B82F6",
  },
  sakura: {
    gradient: "from-[#FFF0F5] via-[#FDE6EF] to-[#FAD8E6]",
    border: "border-[#F7C5D9]",
    accentText: "text-rose-700",
    accentBg: "bg-rose-500",
    patternTint: "#EC4899",
  },
  matcha: {
    gradient: "from-[#EDF9F0] via-[#E2F5E8] to-[#D2EEDB]",
    border: "border-[#BBE4C8]",
    accentText: "text-emerald-800",
    accentBg: "bg-emerald-600",
    patternTint: "#10B981",
  },
  amber: {
    gradient: "from-[#FFF8E8] via-[#FEF1D6] to-[#FDE7BC]",
    border: "border-[#F6D79A]",
    accentText: "text-amber-800",
    accentBg: "bg-amber-500",
    patternTint: "#D97706",
  },
  coral: {
    gradient: "from-[#FFF1ED] via-[#FEE4DC] to-[#FDD5C9]",
    border: "border-[#F9BFB0]",
    accentText: "text-orange-800",
    accentBg: "bg-orange-500",
    patternTint: "#EA580C",
  },
  mint: {
    gradient: "from-[#ECFAF7] via-[#DEF5F0] to-[#CCEFE7]",
    border: "border-[#B4E5DA]",
    accentText: "text-teal-800",
    accentBg: "bg-teal-600",
    patternTint: "#0D9488",
  },
  lavender: {
    gradient: "from-[#F4F1FF] via-[#EBE5FF] to-[#DFD6FE]",
    border: "border-[#CFC2FC]",
    accentText: "text-violet-800",
    accentBg: "bg-violet-600",
    patternTint: "#7C3AED",
  },
  indigo: {
    gradient: "from-[#EEF1FF] via-[#E2E8FF] to-[#D4DEFF]",
    border: "border-[#C0CEFF]",
    accentText: "text-indigo-800",
    accentBg: "bg-indigo-600",
    patternTint: "#4F46E5",
  },
  rose: {
    gradient: "from-[#FFF1F2] via-[#FFE4E6] to-[#FFD5DA]",
    border: "border-[#FECDD3]",
    accentText: "text-rose-800",
    accentBg: "bg-rose-600",
    patternTint: "#E11D48",
  },
  slate: {
    gradient: "from-[#F1F5F9] via-[#E8EEF5] to-[#DCE4EE]",
    border: "border-[#CBD5E1]",
    accentText: "text-slate-700",
    accentBg: "bg-slate-700",
    patternTint: "#475569",
  },
};
