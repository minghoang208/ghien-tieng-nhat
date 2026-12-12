// Pure Canvas 2D Achievement Share Card Exporter for "Ghiền tiếng Nhật"
// 100% XSS-safe: uses only Canvas 2D drawing primitives (no innerHTML, no SVG foreignObject)
// and strictly sanitizes all dynamic text fields.
import { formatSafeDisplayAlias, sanitizePlainText } from "./security";

export interface ShareCardPayload {
  displayAlias: string;
  goalLabel: string;
  levelLabel: string;
  topicTitle: string;
  score100: number;
  correctCount: number;
  totalQuestions: number;
  currentStreak: number;
  siteUrl?: string;
}

const DEFAULT_SITE_URL = "https://ghientiengnhat.io.vn";
const LOGO_ASSET_PATH = "/assets/aistudio/logo_5df55a71.png";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

function loadLocalLogo(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (typeof Image === "undefined") {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timeout = window.setTimeout(() => resolve(null), 1500);
    img.onload = () => {
      window.clearTimeout(timeout);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timeout);
      resolve(null);
    };
    img.src = src;
  });
}

export function buildShareSummaryText(payload: ShareCardPayload): string {
  const alias = formatSafeDisplayAlias(payload.displayAlias, "Học viên");
  const goal = sanitizePlainText(payload.goalLabel, 48);
  const level = sanitizePlainText(payload.levelLabel, 24);
  const topic = sanitizePlainText(payload.topicTitle, 80);
  const siteUrl = payload.siteUrl || DEFAULT_SITE_URL;

  return [
    `Thành tích học tiếng Nhật trên Ghiền tiếng Nhật`,
    `• Học viên: ${alias}`,
    `• Mục tiêu: ${goal} (${level})`,
    `• Bài học: ${topic}`,
    `• Điểm số: ${payload.score100}/100 (${payload.correctCount}/${payload.totalQuestions} câu đúng)`,
    `• Chuỗi giữ lửa: ${payload.currentStreak} ngày liên tiếp`,
    `Cùng luyện 10 câu tiếng Nhật mỗi ngày tại: ${siteUrl}`,
  ].join("\n");
}

export async function renderAchievementCardCanvas(
  payload: ShareCardPayload
): Promise<HTMLCanvasElement> {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Trình duyệt không hỗ trợ xuất ảnh Canvas 2D.");
  }

  const alias = formatSafeDisplayAlias(payload.displayAlias, "Học viên");
  const goalLabel = sanitizePlainText(payload.goalLabel, 48) || "Đạt JLPT N5";
  const levelLabel = sanitizePlainText(payload.levelLabel, 24) || "N5";
  const topicTitle = sanitizePlainText(payload.topicTitle, 80) || "Luyện tập tiếng Nhật";
  const siteDisplay = "ghientiengnhat.io.vn";
  const fontStack =
    '"Plus Jakarta Sans", "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  // 1. Soft pastel editorial background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#F0F9FF");
  bgGrad.addColorStop(0.5, "#FFFFFF");
  bgGrad.addColorStop(1, "#FFF7ED");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Decorative subtle circles (clean, non-noisy)
  ctx.save();
  ctx.fillStyle = "rgba(14, 165, 233, 0.08)";
  ctx.beginPath();
  ctx.arc(1070, 95, 190, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(249, 115, 22, 0.08)";
  ctx.beginPath();
  ctx.arc(130, 560, 170, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Elevated main inner card
  const cardX = 48;
  const cardY = 44;
  const cardW = width - 96;
  const cardH = height - 88;

  ctx.save();
  ctx.shadowColor = "rgba(15, 23, 42, 0.08)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Top accent gradient bar inside card
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.clip();
  const topBarGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
  topBarGrad.addColorStop(0, "#0284C7");
  topBarGrad.addColorStop(0.55, "#6366F1");
  topBarGrad.addColorStop(1, "#F97316");
  ctx.fillStyle = topBarGrad;
  ctx.fillRect(cardX, cardY, cardW, 12);
  ctx.restore();

  // 3. Brand Header Row
  const padX = cardX + 54;
  const headerY = cardY + 58;
  const logoImg = await loadLocalLogo(LOGO_ASSET_PATH);

  let brandTextX = padX;
  if (logoImg) {
    ctx.drawImage(logoImg, padX, headerY - 8, 62, 62);
    brandTextX = padX + 76;
  }

  ctx.fillStyle = "#0F172A";
  ctx.font = `800 32px ${fontStack}`;
  ctx.textBaseline = "top";
  ctx.fillText("Ghiền tiếng Nhật", brandTextX, headerY);

  ctx.fillStyle = "#64748B";
  ctx.font = `600 18px ${fontStack}`;
  ctx.fillText("Luyện phản xạ 10 câu mỗi ngày", brandTextX, headerY + 38);

  // Top-right URL label
  ctx.textAlign = "right";
  ctx.fillStyle = "#0284C7";
  ctx.font = `700 20px ${fontStack}`;
  ctx.fillText(siteDisplay, cardX + cardW - 54, headerY + 12);
  ctx.textAlign = "left";

  // Subtle divider
  ctx.strokeStyle = "#F1F5F9";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, cardY + 148);
  ctx.lineTo(cardX + cardW - 54, cardY + 148);
  ctx.stroke();

  // 4. Left column: Learner Alias, Goal/Level & Topic
  const leftX = padX;
  const contentTopY = cardY + 182;
  const leftMaxW = 580;

  ctx.fillStyle = "#0284C7";
  ctx.font = `800 18px ${fontStack}`;
  ctx.fillText("THÀNH TÍCH HOÀN THÀNH BÀI HỌC", leftX, contentTopY);

  ctx.fillStyle = "#0F172A";
  ctx.font = `900 44px ${fontStack}`;
  ctx.fillText(truncateText(ctx, alias, leftMaxW), leftX, contentTopY + 36);

  ctx.fillStyle = "#475569";
  ctx.font = `700 22px ${fontStack}`;
  ctx.fillText(
    truncateText(ctx, `Mục tiêu: ${goalLabel}  ·  Cấp độ ${levelLabel}`, leftMaxW),
    leftX,
    contentTopY + 104
  );

  // Topic box
  const topicBoxY = contentTopY + 154;
  drawRoundedRect(ctx, leftX, topicBoxY, leftMaxW, 84, 20);
  ctx.fillStyle = "#F8FAFC";
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#64748B";
  ctx.font = `700 15px ${fontStack}`;
  ctx.fillText("CHỦ ĐỀ VỪA LUYỆN", leftX + 22, topicBoxY + 16);

  ctx.fillStyle = "#0F172A";
  ctx.font = `800 24px ${fontStack}`;
  ctx.fillText(
    truncateText(ctx, topicTitle, leftMaxW - 44),
    leftX + 22,
    topicBoxY + 42
  );

  // 5. Right column: Score Highlight Panel
  const rightX = cardX + cardW - 54 - 380;
  const rightW = 380;
  const scoreCardY = contentTopY + 6;
  const scoreCardH = 232;

  const isPass = payload.score100 >= 70;
  const scoreGrad = ctx.createLinearGradient(
    rightX,
    scoreCardY,
    rightX + rightW,
    scoreCardY + scoreCardH
  );
  if (isPass) {
    scoreGrad.addColorStop(0, "#ECFDF5");
    scoreGrad.addColorStop(1, "#E0F2FE");
  } else {
    scoreGrad.addColorStop(0, "#FFFBEB");
    scoreGrad.addColorStop(1, "#FFF1F2");
  }

  drawRoundedRect(ctx, rightX, scoreCardY, rightW, scoreCardH, 28);
  ctx.fillStyle = scoreGrad;
  ctx.fill();
  ctx.strokeStyle = isPass ? "#A7F3D0" : "#FDE68A";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "center";
  const rightCenterX = rightX + rightW / 2;

  ctx.fillStyle = isPass ? "#047857" : "#B45309";
  ctx.font = `800 17px ${fontStack}`;
  ctx.fillText("ĐIỂM SỐ ĐẠT ĐƯỢC", rightCenterX, scoreCardY + 26);

  ctx.fillStyle = "#0F172A";
  ctx.font = `900 92px ${fontStack}`;
  ctx.fillText(`${payload.score100}`, rightCenterX - 28, scoreCardY + 56);

  ctx.fillStyle = "#64748B";
  ctx.font = `800 32px ${fontStack}`;
  ctx.textAlign = "left";
  ctx.fillText("/ 100", rightCenterX + 52, scoreCardY + 106);

  ctx.textAlign = "center";
  ctx.fillStyle = "#334155";
  ctx.font = `700 21px ${fontStack}`;
  ctx.fillText(
    `Chính xác ${payload.correctCount}/${payload.totalQuestions} câu`,
    rightCenterX,
    scoreCardY + 178
  );

  // 6. Bottom Footer Strip: Streak + Domain
  const footerY = cardY + cardH - 96;
  drawRoundedRect(ctx, padX, footerY, cardW - 108, 64, 18);
  ctx.fillStyle = "#FFF7ED";
  ctx.fill();
  ctx.strokeStyle = "#FED7AA";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#C2410C";
  ctx.font = `800 22px ${fontStack}`;
  ctx.fillText(
    `Chuỗi học tập: ${payload.currentStreak} ngày liên tiếp`,
    padX + 24,
    footerY + 20
  );

  ctx.textAlign = "right";
  ctx.fillStyle = "#475569";
  ctx.font = `700 18px ${fontStack}`;
  ctx.fillText(
    `Luyện ngay tại ${siteDisplay}`,
    cardX + cardW - 54 - 24,
    footerY + 22
  );
  ctx.textAlign = "left";

  return canvas;
}

export async function downloadAchievementCardPng(
  payload: ShareCardPayload
): Promise<boolean> {
  const canvas = await renderAchievementCardCanvas(payload);

  return new Promise((resolve) => {
    const filename = `ghien-tieng-nhat-${payload.score100}diem.png`;

    const triggerDownload = (href: string, revokeAfter: boolean) => {
      const link = document.createElement("a");
      link.download = filename;
      link.href = href;
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (revokeAfter) {
        window.setTimeout(() => URL.revokeObjectURL(href), 2000);
      }
      resolve(true);
    };

    if (typeof canvas.toBlob === "function") {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            triggerDownload(url, true);
          } else {
            try {
              const dataUrl = canvas.toDataURL("image/png");
              triggerDownload(dataUrl, false);
            } catch {
              resolve(false);
            }
          }
        },
        "image/png"
      );
    } else {
      try {
        const dataUrl = canvas.toDataURL("image/png");
        triggerDownload(dataUrl, false);
      } catch {
        resolve(false);
      }
    }
  });
}
