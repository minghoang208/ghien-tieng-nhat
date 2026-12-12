import React, { useId } from "react";
import { TopicPatternKey } from "../types";

interface TopicPatternSvgProps {
  patternId: TopicPatternKey;
  color: string;
  opacity?: number;
}

/**
 * Subtle Japanese traditional & contextual SVG watermark patterns
 * layered gently behind pastel topic cards and quiz stage cards.
 */
export const TopicPatternSvg: React.FC<TopicPatternSvgProps> = React.memo(
  ({ patternId, color, opacity = 0.08 }) => {
    const uid = useId().replace(/:/g, "");
    const patKey = `jp-pat-${patternId}-${uid}`;

    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity }}
      >
        <defs>
          {patternId === "seigaiha" && (
            <pattern
              id={patKey}
              width="56"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 28 A28 28 0 0 1 56 28 M8 28 A20 20 0 0 1 48 28 M16 28 A12 12 0 0 1 40 28"
                fill="none"
                stroke={color}
                strokeWidth="1.5"
              />
              <path
                d="M-28 14 A28 28 0 0 1 28 14 M28 14 A28 28 0 0 1 84 14"
                fill="none"
                stroke={color}
                strokeWidth="1.2"
              />
            </pattern>
          )}

          {patternId === "asanoha" && (
            <pattern
              id={patKey}
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M24 0 L48 24 L24 48 L0 24 Z M24 0 L24 48 M0 24 L48 24 M12 12 L36 36 M36 12 L12 36"
                fill="none"
                stroke={color}
                strokeWidth="1.15"
              />
            </pattern>
          )}

          {patternId === "petals" && (
            <pattern
              id={patKey}
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M18 14 C22 6, 30 10, 26 18 C22 24, 14 20, 18 14 Z"
                fill={color}
              />
              <path
                d="M48 42 C53 35, 60 40, 55 47 C50 53, 43 48, 48 42 Z"
                fill={color}
              />
              <circle cx="48" cy="14" r="2.2" fill={color} />
              <circle cx="14" cy="48" r="2" fill={color} />
            </pattern>
          )}

          {patternId === "leaves" && (
            <pattern
              id={patKey}
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M12 28 Q22 10 38 14 Q34 32 12 28 Z M12 28 L30 18"
                fill="none"
                stroke={color}
                strokeWidth="1.4"
              />
              <circle cx="44" cy="44" r="3" fill="none" stroke={color} strokeWidth="1.2" />
            </pattern>
          )}

          {patternId === "waves" && (
            <pattern
              id={patKey}
              width="60"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 15 Q15 5 30 15 T60 15"
                fill="none"
                stroke={color}
                strokeWidth="1.6"
              />
              <path
                d="M0 27 Q15 17 30 27 T60 27"
                fill="none"
                stroke={color}
                strokeWidth="1.2"
              />
            </pattern>
          )}

          {patternId === "tracks" && (
            <pattern
              id={patKey}
              width="48"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 12 L48 12 M0 24 L48 24 M12 8 L12 28 M36 8 L36 28"
                fill="none"
                stroke={color}
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            </pattern>
          )}

          {patternId === "coins" && (
            <pattern
              id={patKey}
              width="52"
              height="52"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="26" cy="26" r="14" fill="none" stroke={color} strokeWidth="1.4" />
              <rect x="22" y="22" width="8" height="8" rx="1" fill="none" stroke={color} strokeWidth="1.2" />
            </pattern>
          )}

          {patternId === "clouds" && (
            <pattern
              id={patKey}
              width="72"
              height="44"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M12 28 H54 A8 8 0 0 0 54 14 A12 12 0 0 0 30 12 A9 9 0 0 0 12 28 Z"
                fill="none"
                stroke={color}
                strokeWidth="1.3"
              />
            </pattern>
          )}

          {patternId === "dots" && (
            <pattern
              id={patKey}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="8" cy="8" r="2.2" fill={color} />
              <circle cx="22" cy="22" r="1.6" fill={color} />
            </pattern>
          )}

          {patternId === "grid" && (
            <pattern
              id={patKey}
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M36 0 L0 0 0 36"
                fill="none"
                stroke={color}
                strokeWidth="1.1"
              />
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patKey})`} />
      </svg>
    );
  }
);
