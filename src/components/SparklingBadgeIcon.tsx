import React, { useId } from "react";
import { MilestoneDay } from "../types";

interface SparklingBadgeIconProps {
  days: MilestoneDay;
  unlocked: boolean;
  size?: number;
  className?: string;
}

interface PaletteSpec {
  rimStart: string;
  rimMid: string;
  rimEnd: string;
  bodyStart: string;
  bodyEnd: string;
  accent: string;
  numberColor: string;
  subColor: string;
  sparkle: string;
}

const PALETTES: Record<MilestoneDay, PaletteSpec> = {
  5: {
    rimStart: "#FDBA74",
    rimMid: "#F97316",
    rimEnd: "#C2410C",
    bodyStart: "#FFEDD5",
    bodyEnd: "#FB923C",
    accent: "#FEF08A",
    numberColor: "#7C2D12",
    subColor: "#9A3412",
    sparkle: "#FDE047",
  },
  10: {
    rimStart: "#E0F2FE",
    rimMid: "#38BDF8",
    rimEnd: "#0369A1",
    bodyStart: "#F0F9FF",
    bodyEnd: "#7DD3FC",
    accent: "#FFFFFF",
    numberColor: "#0C4A6E",
    subColor: "#0369A1",
    sparkle: "#E0F2FE",
  },
  15: {
    rimStart: "#A7F3D0",
    rimMid: "#10B981",
    rimEnd: "#047857",
    bodyStart: "#ECFDF5",
    bodyEnd: "#34D399",
    accent: "#FDE68A",
    numberColor: "#064E3B",
    subColor: "#065F46",
    sparkle: "#FEF08A",
  },
  20: {
    rimStart: "#C7D2FE",
    rimMid: "#6366F1",
    rimEnd: "#3730A3",
    bodyStart: "#EEF2FF",
    bodyEnd: "#818CF8",
    accent: "#FDE047",
    numberColor: "#1E1B4B",
    subColor: "#312E81",
    sparkle: "#E0E7FF",
  },
  30: {
    rimStart: "#FEF08A",
    rimMid: "#F59E0B",
    rimEnd: "#B45309",
    bodyStart: "#FFFBEB",
    bodyEnd: "#FBBF24",
    accent: "#FFFFFF",
    numberColor: "#78350F",
    subColor: "#92400E",
    sparkle: "#FEF9C3",
  },
  50: {
    rimStart: "#F5D0FE",
    rimMid: "#C026D3",
    rimEnd: "#701A75",
    bodyStart: "#FDF4FF",
    bodyEnd: "#E879F9",
    accent: "#FEF08A",
    numberColor: "#4A044E",
    subColor: "#701A75",
    sparkle: "#FDE047",
  },
  100: {
    rimStart: "#FDE68A",
    rimMid: "#F43F5E",
    rimEnd: "#9F1239",
    bodyStart: "#FFF1F2",
    bodyEnd: "#FB7185",
    accent: "#FEF08A",
    numberColor: "#881337",
    subColor: "#9F1239",
    sparkle: "#FEF08A",
  },
  200: {
    rimStart: "#FED7AA",
    rimMid: "#EA580C",
    rimEnd: "#9A3412",
    bodyStart: "#FFF7ED",
    bodyEnd: "#F97316",
    accent: "#FEF08A",
    numberColor: "#431407",
    subColor: "#7C2D12",
    sparkle: "#FEF9C3",
  },
  365: {
    rimStart: "#FEF08A",
    rimMid: "#EAB308",
    rimEnd: "#CA8A04",
    bodyStart: "#1E293B",
    bodyEnd: "#0F172A",
    accent: "#FDE047",
    numberColor: "#FEF08A",
    subColor: "#FDE68A",
    sparkle: "#FEF08A",
  },
};

export const SparklingBadgeIcon: React.FC<SparklingBadgeIconProps> = ({
  days,
  unlocked,
  size = 64,
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");
  const p = PALETTES[days];

  const rimGradId = `rim-${uid}`;
  const bodyGradId = `body-${uid}`;
  const clipId = `clip-${uid}`;
  const sheenGradId = `sheen-${uid}`;

  // Distinct outer crest silhouette per milestone tier
  const renderOuterShape = (fill: string, stroke?: string, strokeWidth = 0) => {
    switch (days) {
      case 5:
        // Hexagonal flame crest
        return (
          <polygon
            points="50,8 84,27 84,71 50,92 16,71 16,27"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      case 10:
        // Samurai katana shield
        return (
          <path
            d="M50 8 L85 20 L82 58 C80 74 66 86 50 93 C34 86 20 74 18 58 L15 20 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      case 15:
        // Jade octagonal shrine crest
        return (
          <polygon
            points="33,10 67,10 90,33 90,67 67,90 33,90 10,67 10,33"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      case 20:
        // Bushido pointed emblem
        return (
          <path
            d="M50 6 L88 26 L78 76 L50 94 L22 76 L12 26 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      case 30:
        // Golden sunburst 12-point Fuji seal
        return (
          <polygon
            points="50,4 61,15 76,12 80,27 94,35 88,50 94,65 80,73 76,88 61,85 50,96 39,85 24,88 20,73 6,65 12,50 6,35 20,27 24,12 39,15"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      case 50:
        // Crystal sakura star crest
        return (
          <path
            d="M50 5 L63 18 L83 17 L82 37 L95 50 L82 63 L83 83 L63 82 L50 95 L37 82 L17 83 L18 63 L5 50 L18 37 L17 17 L37 18 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      case 100:
      case 200:
      case 365:
        // Imperial diamond-crown medallion
        return (
          <path
            d="M50 4 L66 14 L86 14 L92 34 L96 52 L84 74 L68 88 L50 96 L32 88 L16 74 L4 52 L8 34 L14 14 L34 14 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
    }
  };

  // Unique top motif per milestone
  const renderMotif = () => {
    const color = unlocked ? p.accent : "#CBD5E1";
    const strokeCol = unlocked ? p.rimEnd : "#94A3B8";
    switch (days) {
      case 5:
        // Sakura flame crown
        return (
          <path
            d="M50 14 C54 20 57 24 54 29 C52 31 48 31 46 29 C43 24 46 20 50 14 Z"
            fill={color}
            stroke={strokeCol}
            strokeWidth="1.2"
          />
        );
      case 10:
        // Crossed katana chevron
        return (
          <g stroke={strokeCol} strokeWidth="2.2" strokeLinecap="round">
            <line x1="39" y1="26" x2="61" y2="17" />
            <line x1="61" y1="26" x2="39" y2="17" />
          </g>
        );
      case 15:
        // Mini Torii Gate
        return (
          <g fill={strokeCol}>
            <rect x="36" y="17" width="28" height="3" rx="1.5" />
            <rect x="39" y="22" width="22" height="2" rx="1" />
            <rect x="41" y="19" width="2.6" height="9" rx="1" />
            <rect x="56.4" y="19" width="2.6" height="9" rx="1" />
          </g>
        );
      case 20:
        // Kabuto samurai crescent horns
        return (
          <path
            d="M36 24 C40 16 46 15 50 20 C54 15 60 16 64 24 C58 21 53 22 50 26 C47 22 42 21 36 24 Z"
            fill={color}
            stroke={strokeCol}
            strokeWidth="1.2"
          />
        );
      case 30:
        // Snow-capped Mt. Fuji miniature
        return (
          <g>
            <path d="M35 30 L46 17 L54 17 L65 30 Z" fill={strokeCol} opacity="0.85" />
            <path d="M46 17 L54 17 L57 22 L53 20.5 L50 23 L47 20.5 L43 22 Z" fill="#FFFFFF" />
          </g>
        );
      case 50:
        // 5-petal sakura bloom
        return (
          <g transform="translate(50 22)" fill={color} stroke={strokeCol} strokeWidth="0.9">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-5"
                rx="2.6"
                ry="4.5"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="2" fill={strokeCol} />
          </g>
        );
      case 100:
      case 200:
      case 365:
        // Imperial 3-peak crown
        return (
          <path
            d="M35 28 L38 17 L45 23 L50 14 L55 23 L62 17 L65 28 Z"
            fill={color}
            stroke={strokeCol}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        );
    }
  };

  const numberFontSize = days >= 100 ? 23 : 28;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label={`Huy hiệu chuỗi ${days} ngày${unlocked ? " (đã mở khóa)" : " (chưa mở khóa)"}`}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={unlocked ? p.rimStart : "#E2E8F0"} />
            <stop offset="50%" stopColor={unlocked ? p.rimMid : "#CBD5E1"} />
            <stop offset="100%" stopColor={unlocked ? p.rimEnd : "#94A3B8"} />
          </linearGradient>

          <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={unlocked ? p.bodyStart : "#F8FAFC"} />
            <stop offset="100%" stopColor={unlocked ? p.bodyEnd : "#E2E8F0"} />
          </linearGradient>

          <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <clipPath id={clipId}>{renderOuterShape("#000")}</clipPath>
        </defs>

        {/* Soft ambient halo when unlocked */}
        {unlocked && (
          <circle
            cx="50"
            cy="52"
            r="43"
            fill={p.glowColor}
            opacity="0.45"
          />
        )}

        {/* Outer metallic rim */}
        {renderOuterShape(`url(#${rimGradId})`)}

        {/* Inner enameled face */}
        <g transform="translate(50 50) scale(0.84) translate(-50 -50)">
          {renderOuterShape(
            `url(#${bodyGradId})`,
            unlocked ? "#FFFFFF" : "#CBD5E1",
            2
          )}
        </g>

        {/* Subtle inner ring highlight */}
        <circle
          cx="50"
          cy="54"
          r="27"
          fill="none"
          stroke={unlocked ? "#FFFFFF" : "#CBD5E1"}
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity={unlocked ? "0.65" : "0.5"}
        />

        {/* Milestone-specific cultural crest motif */}
        {renderMotif()}

        {/* Bold Milestone Day Number */}
        <text
          x="50"
          y="60"
          textAnchor="middle"
          fill={unlocked ? p.numberColor : "#64748B"}
          fontWeight="900"
          fontSize={numberFontSize}
          fontFamily="Plus Jakarta Sans, sans-serif"
          style={{ letterSpacing: "-0.04em" }}
        >
          {days}
        </text>

        {/* Clear 'NGÀY' label right beneath number */}
        <text
          x="50"
          y="73.5"
          textAnchor="middle"
          fill={unlocked ? p.subColor : "#94A3B8"}
          fontWeight="800"
          fontSize="8.8"
          fontFamily="Plus Jakarta Sans, sans-serif"
          style={{ letterSpacing: "0.08em" }}
        >
          NGÀY
        </text>

        {/* Animated diagonal metallic shimmer sweep */}
        {unlocked && (
          <g clipPath={`url(#${clipId})`}>
            <rect
              x="-20"
              y="0"
              width="34"
              height="100"
              fill={`url(#${sheenGradId})`}
              className="badge-sheen"
            />
          </g>
        )}

        {/* Animated 4-point sparkling glints */}
        {unlocked && (
          <g>
            <path
              d="M15 18 L17.2 12 L19.4 18 L25.4 20.2 L19.4 22.4 L17.2 28.4 L15 22.4 L9 20.2 Z"
              fill={p.sparkle}
              stroke={p.rimEnd}
              strokeWidth="0.6"
              className="badge-twinkle-1"
            />
            <path
              d="M82 22 L83.8 17.5 L85.6 22 L90 23.8 L85.6 25.6 L83.8 30 L82 25.6 L77.5 23.8 Z"
              fill="#FFFFFF"
              stroke={p.rimMid}
              strokeWidth="0.6"
              className="badge-twinkle-2"
            />
            <path
              d="M78 76 L79.5 72 L81 76 L85 77.5 L81 79 L79.5 83 L78 79 L74 77.5 Z"
              fill={p.sparkle}
              stroke={p.rimEnd}
              strokeWidth="0.5"
              className="badge-twinkle-3"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
