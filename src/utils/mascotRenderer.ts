// Standalone Canvas Vector Mascot Renderer for Ghiền tiếng Nhật
import { getMascotDef } from "../data/mascotData";

export function renderAnimatedMascotFrame(
  canvas: HTMLCanvasElement,
  mascotType: string,
  timeSeconds: number,
  isIdle: boolean = false
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2, height / 2 + 4);
  const scale = width / 118;
  ctx.scale(scale, scale);
  drawAnimatedMascot(ctx, 0, 0, mascotType, timeSeconds, isIdle);
  ctx.restore();
}

export function drawAnimatedMascot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  mascot: string,
  time: number,
  isFinished: boolean
) {
  ctx.save();
  ctx.translate(x, y);

  // Step cycle bounce
  const stepBounce = isFinished ? 0 : Math.sin(time * 18) * 8;
  const legSwing = isFinished ? 0 : Math.sin(time * 18) * 0.35;
  const tailWag = Math.sin(time * 20) * 0.3;
  const wingFlap = Math.sin(time * 24) * 0.4;

  ctx.translate(0, stepBounce);

  if (mascot === "cat") {
    // 🐱 KOREAN K-CAT MASCOT
    drawMascotCat(ctx, legSwing, tailWag);
  } else if (mascot === "rabbit") {
    // 🐰 PINK BUNNY MASCOT
    drawMascotRabbit(ctx, legSwing);
  } else if (mascot === "penguin") {
    // 🐧 PORORO PENGUIN MASCOT
    drawMascotPenguin(ctx, legSwing);
  } else if (mascot === "bear") {
    // 🐻 TEDDY BEAR MASCOT
    drawMascotBear(ctx, legSwing);
  } else if (mascot === "panda") {
    // 🐼 FUBAO PANDA MASCOT
    drawMascotPanda(ctx, legSwing);
  } else if (mascot === "chick") {
    // 🐥 K-CHICK MASCOT
    drawMascotChick(ctx, legSwing, wingFlap);
  } else if (mascot === "hamster") {
    // 🐹 CHUBBY HAMSTER MASCOT
    drawMascotHamster(ctx, legSwing);
  } else if (mascot === "dino") {
    // 🦖 BABY DINO MASCOT
    drawMascotDino(ctx, legSwing, tailWag);
  } else if (mascot === "pig") {
    // 🐷 LUCKY PIGGY MASCOT
    drawMascotPig(ctx, legSwing, tailWag);
  } else if (mascot === "fox") {
    // 🦊 FENNEC FOX MASCOT
    drawMascotFox(ctx, legSwing, tailWag);
  } else if (mascot === "duck") {
    // 🦆 YELLOW DUCK MASCOT
    drawMascotDuck(ctx, legSwing, wingFlap);
  } else if (mascot === "frog") {
    // 🐸 KERO FROG MASCOT
    drawMascotFrog(ctx, legSwing);
  } else if (mascot === "dog") {
    // 🐕 KOREAN JINDO DOG
    drawMascotDog(ctx, legSwing, tailWag);
  } else if (mascot === "japanese_dragon" || mascot === "ryu" || mascot === "dragon") {
    // 🐉 RỒNG THẦN RYU (Emerald Japanese Dragon)
    drawMascotRyu(ctx, legSwing, tailWag);
  } else if (mascot === "torii") {
    // ⛩️ CỔNG TORII KYOTO
    drawMascotTorii(ctx, legSwing);
  } else if (mascot === "fuji") {
    // 🗻 NÚI PHÚ SĨ
    drawMascotFuji(ctx, legSwing);
  } else if (mascot === "shinkansen") {
    // 🚅 TÀU SHINKANSEN
    drawMascotShinkansen(ctx, legSwing);
  } else if (mascot === "sakura") {
    // 🌸 HOA ANH ĐÀO SAKURA
    drawMascotSakura(ctx, legSwing);
  } else if (mascot === "daruma") {
    // 🔴 BÚP BÊ DARUMA
    drawMascotDaruma(ctx, legSwing);
  } else if (mascot === "maneki_neko" || mascot === "maneki_black" || mascot === "manekineko") {
    // 🐱 MÈO THẦN TÀI
    drawMascotManekineko(ctx, legSwing, tailWag);
  } else if (mascot === "sushi") {
    // 🍣 SUSHI CÁ HỒI
    drawMascotSushi(ctx, legSwing);
  } else if (mascot === "ramen") {
    // 🍜 BÁT MÌ RAMEN
    drawMascotRamen(ctx, legSwing);
  } else if (mascot === "onigiri") {
    // 🍙 CƠM NẮM ONIGIRI
    drawMascotOnigiri(ctx, legSwing);
  } else if (mascot === "ninja") {
    // 🥷 CHIBI NINJA (NARUTO RUN)
    drawMascotNinja(ctx, legSwing);
  } else if (mascot === "samurai") {
    // ⚔️ VÕ SĨ SAMURAI
    drawMascotSamurai(ctx, legSwing);
  } else if (mascot === "shiba_inu" || mascot === "hachiko") {
    // 🐕 CHÓ SHIBA KHĂN XANH
    drawMascotShiba(ctx, legSwing, tailWag);
  } else if (mascot === "kitsune") {
    // 🦊 CÁO THẦN ĐẠO KITSUNE
    drawMascotKitsune(ctx, legSwing, tailWag);
  } else if (mascot === "koinobori") {
    // 🎏 CỜ CÁ CHÉP
    drawMascotKoinobori(ctx, legSwing);
  } else if (mascot === "dango") {
    // 🍡 BÁNH DANGO 3 MÀU
    drawMascotDango(ctx, legSwing);
  } else if (mascot === "takoyaki") {
    // 🐙 BÁNH BẠCH TUỘC TAKOYAKI
    drawMascotTakoyaki(ctx, legSwing);
  } else if (mascot === "taiyaki") {
    // 🐟 BÁNH CÁ TAIYAKI
    drawMascotTaiyaki(ctx, legSwing);
  } else if (mascot === "origami_crane" || mascot === "origami") {
    // 🕊️ HẠC GIẤY ORIGAMI
    drawMascotOrigami(ctx, legSwing);
  } else if (mascot === "tokyo_tower") {
    // 🗼 THÁP TOKYO
    drawMascotTokyoTower(ctx, legSwing);
  } else if (mascot === "himeji_castle") {
    // 🏯 LÂU ĐÀI HIMEJI
    drawMascotCastle(ctx, legSwing);
  } else if (mascot === "nara_deer") {
    // 🦌 HƯƠU ĐỀN NARA
    drawMascotNaraDeer(ctx, legSwing);
  } else if (mascot === "snow_monkey" || mascot === "onsen") {
    // 🐒 KHỈ TUYẾT ONSEN
    drawMascotSnowMonkey(ctx, legSwing);
  } else if (mascot === "bonsai") {
    // 🪴 CÂY BONSAI
    drawMascotBonsai(ctx, legSwing);
  } else if (mascot === "tanuki") {
    // 🦝 LỬNG CHÓ TANUKI
    drawMascotTanuki(ctx, legSwing);
  } else if (mascot === "gundam") {
    // 🤖 MECHA ROBOT
    drawMascotMecha(ctx, legSwing);
  } else if (mascot === "matcha") {
    // 🍵 BÁT TRÀ MATCHA
    drawMascotMatcha(ctx, legSwing);
  } else if (mascot === "godzilla") {
    // 🦖 QUÁI THÚ GODZILLA
    drawMascotGodzilla(ctx, legSwing, tailWag);
  } else if (mascot === "tempura") {
    // 🍤 TÔM TEMPURA GIÒN
    drawMascotTempura(ctx, legSwing);
  } else if (mascot === "bento") {
    // 🍱 HỘP CƠM BENTO
    drawMascotBento(ctx, legSwing);
  } else if (mascot === "narutomaki") {
    // 🍥 CHẢ CÁ XOẮN HỒNG
    drawMascotNarutomaki(ctx, legSwing);
  } else if (mascot === "oden") {
    // 🍢 XIÊN ODEN NÓNG HỔI
    drawMascotOden(ctx, legSwing);
  } else if (mascot === "nabe") {
    // 🍲 NỒI LẨU NABE
    drawMascotNabe(ctx, legSwing);
  } else if (mascot === "arcade_game") {
    // 🕹️ MÁY GAME THÙNG RETRO
    drawMascotArcade(ctx, legSwing);
  } else if (mascot === "furin") {
    // 🎐 CHUÔNG GIÓ THỦY TINH
    drawMascotFurin(ctx, legSwing, tailWag);
  } else if (mascot === "sumo") {
    // 🤼 VÕ SĨ SUMO
    drawMascotSumo(ctx, legSwing);
  } else if (mascot === "geisha") {
    // 👘 NÀNG GEISHA KIMONO
    drawMascotGeisha(ctx, legSwing);
  } else if (mascot === "chouchin") {
    // 🏮 ĐÈN LỒNG ĐỎ IZAKAYA
    drawMascotChouchin(ctx, legSwing);
  } else if (mascot === "tengu") {
    // 👺 QUỶ MŨI DÀI TENGU
    drawMascotTengu(ctx, legSwing);
  } else if (mascot === "oni") {
    // 👹 QUỶ ĐỎ SỪNG VÀNG ONI
    drawMascotOni(ctx, legSwing);
  } else if (mascot === "kokeshi") {
    // 🎎 BÚP BÊ GỖ KOKESHI
    drawMascotKokeshi(ctx, legSwing);
  } else if (mascot === "wagasa") {
    // ☂️ DÙ GIẤY WAGASA
    drawMascotWagasa(ctx, legSwing);
  } else if (mascot === "kadomatsu") {
    // 🎍 CÂY TẾT KADOMATSU
    drawMascotKadomatsu(ctx, legSwing);
  } else if (mascot === "tanabata") {
    // 🎋 TRÚC ĐIỀU ƯỚC TANABATA
    drawMascotTanabata(ctx, legSwing);
  } else if (mascot === "goen_coin") {
    // 🪙 ĐỒNG XU 5 YÊN GO-EN
    drawMascotGoenCoin(ctx, legSwing);
  } else {
    // 🎌 UNBOXED CARTOON MASCOT (No box, no frame!)
    drawUniversalUnboxedMascot(ctx, mascot, legSwing, tailWag, time, isFinished);
  }

  ctx.restore();
}

// 🐉 Rồng Thần Ryu (Emerald Japanese Dragon Runner - Handcrafted Vector)
function drawMascotRyu(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Tail with golden fin
  ctx.save();
  ctx.translate(-38, -6);
  ctx.rotate(tailWag);
  ctx.strokeStyle = "#10B981";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-22, -18, -32, 6);
  ctx.stroke();
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.moveTo(-32, 6);
  ctx.lineTo(-44, -2);
  ctx.lineTo(-38, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Running Dragon Claws
  ctx.save();
  ctx.translate(-24, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#059669";
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-4, 25, 3, 0, Math.PI * 2);
  ctx.arc(3, 25, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(22, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#059669";
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-4, 25, 3, 0, Math.PI * 2);
  ctx.arc(3, 25, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Emerald Body
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.roundRect(-38, -10, 76, 44, 22);
  ctx.fill();

  // Pale Yellow Underbelly
  ctx.fillStyle = "#FEF08A";
  ctx.beginPath();
  ctx.roundRect(-22, 8, 48, 22, 10);
  ctx.fill();
  ctx.strokeStyle = "#F59E0B";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-10, 14); ctx.lineTo(16, 14);
  ctx.moveTo(-8, 20); ctx.lineTo(18, 20);
  ctx.stroke();

  // Gold Back Spines
  ctx.fillStyle = "#F59E0B";
  for (let sx = -30; sx <= 10; sx += 14) {
    ctx.beginPath();
    ctx.moveTo(sx, -10);
    ctx.lineTo(sx + 6, -18);
    ctx.lineTo(sx + 12, -10);
    ctx.closePath();
    ctx.fill();
  }

  // Dragon Head
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.arc(32, -18, 26, 0, Math.PI * 2);
  ctx.fill();

  // Golden Horns (Antlers)
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.moveTo(22, -38);
  ctx.lineTo(26, -56);
  ctx.lineTo(32, -40);
  ctx.lineTo(38, -52);
  ctx.lineTo(38, -36);
  ctx.closePath();
  ctx.fill();

  // Snout & Nostrils
  ctx.fillStyle = "#34D399";
  ctx.beginPath();
  ctx.roundRect(42, -16, 16, 14, 7);
  ctx.fill();
  ctx.fillStyle = "#065F46";
  ctx.beginPath();
  ctx.arc(52, -11, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Golden Whisker
  ctx.strokeStyle = "#FDE047";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(48, -6);
  ctx.quadraticCurveTo(62, -2, 68, -14);
  ctx.stroke();

  // Fierce & Cute Eye
  ctx.fillStyle = "#FDE047";
  ctx.beginPath();
  ctx.arc(32, -22, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.arc(33, -22, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(34, -24, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Pink Blush
  ctx.fillStyle = "rgba(244, 63, 94, 0.45)";
  ctx.beginPath();
  ctx.arc(28, -8, 6, 0, Math.PI * 2);
  ctx.fill();
}

// ⛩️ Cổng Torii Kyoto Runner
function drawMascotTorii(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Geta Running Sandals
  ctx.save();
  ctx.translate(-20, 24);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 4);
  ctx.fill();
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-8, 10, 16, 5, 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 24);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 4);
  ctx.fill();
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-8, 10, 16, 5, 2);
  ctx.fill();
  ctx.restore();

  // Plinths
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.roundRect(-28, 18, 16, 8, 3);
  ctx.roundRect(12, 18, 16, 8, 3);
  ctx.fill();

  // Red Pillars
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.roundRect(-26, -30, 12, 50, 4);
  ctx.roundRect(14, -30, 12, 50, 4);
  ctx.fill();

  // Middle Tie Beam
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.roundRect(-34, -14, 68, 9, 4);
  ctx.fill();

  // Black Tablet
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.roundRect(-7, -26, 14, 14, 3);
  ctx.fill();
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(0, -19, 3, 0, Math.PI * 2);
  ctx.fill();

  // Upper Roof Beam
  ctx.fillStyle = "#B91C1C";
  ctx.beginPath();
  ctx.moveTo(-42, -28);
  ctx.lineTo(42, -28);
  ctx.lineTo(38, -20);
  ctx.lineTo(-38, -20);
  ctx.closePath();
  ctx.fill();

  // Curved Black Roof
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.moveTo(-46, -35);
  ctx.quadraticCurveTo(0, -32, 46, -35);
  ctx.lineTo(44, -28);
  ctx.quadraticCurveTo(0, -26, -44, -28);
  ctx.closePath();
  ctx.fill();

  // Cute Eyes & Blush
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, 2, 3.5, 0, Math.PI * 2);
  ctx.arc(8, 2, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(244, 63, 94, 0.4)";
  ctx.beginPath();
  ctx.arc(-14, 6, 4, 0, Math.PI * 2);
  ctx.arc(14, 6, 4, 0, Math.PI * 2);
  ctx.fill();
}

// 🗻 Núi Phú Sĩ Runner
function drawMascotFuji(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Sneakers
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#0284C7";
  ctx.roundRect(-7, 0, 14, 12, 6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-8, 8, 16, 5, 2.5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#0284C7";
  ctx.roundRect(-7, 0, 14, 12, 6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-8, 8, 16, 5, 2.5);
  ctx.fill();
  ctx.restore();

  // Red Rising Sun
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(22, -34, 16, 0, Math.PI * 2);
  ctx.fill();

  // Mountain Body
  ctx.fillStyle = "#0284C7";
  ctx.beginPath();
  ctx.moveTo(-44, 22);
  ctx.lineTo(44, 22);
  ctx.lineTo(18, -28);
  ctx.lineTo(-18, -28);
  ctx.closePath();
  ctx.fill();

  // Mountain Shadow
  ctx.fillStyle = "#0369A1";
  ctx.beginPath();
  ctx.moveTo(-44, 22);
  ctx.lineTo(0, 22);
  ctx.lineTo(0, -28);
  ctx.lineTo(-18, -28);
  ctx.closePath();
  ctx.fill();

  // Snowy Peak with Scallops
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(-18, -28);
  ctx.lineTo(18, -28);
  ctx.lineTo(26, -10);
  ctx.quadraticCurveTo(14, -6, 8, -12);
  ctx.quadraticCurveTo(0, -4, -6, -12);
  ctx.quadraticCurveTo(-16, -6, -26, -10);
  ctx.closePath();
  ctx.fill();

  // Anime Face
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, 4, 3.5, 0, Math.PI * 2);
  ctx.arc(8, 4, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-7, 3, 1.5, 0, Math.PI * 2);
  ctx.arc(9, 3, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(244, 63, 94, 0.4)";
  ctx.beginPath();
  ctx.arc(-16, 8, 5, 0, Math.PI * 2);
  ctx.arc(16, 8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 7, 3.5, 0.1, Math.PI - 0.1);
  ctx.stroke();
}

// 🚅 Tàu Shinkansen Runner
function drawMascotShinkansen(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Speed lines
  ctx.strokeStyle = "rgba(59, 130, 246, 0.5)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-52, -6); ctx.lineTo(-76, -6);
  ctx.moveTo(-48, 6); ctx.lineTo(-70, 6);
  ctx.moveTo(-46, -18); ctx.lineTo(-68, -18);
  ctx.stroke();

  // Wheels
  ctx.save();
  ctx.translate(-18, 25);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#94A3B8";
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(22, 25);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#94A3B8";
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Bullet Train Body
  ctx.fillStyle = "#F8FAFC";
  ctx.beginPath();
  ctx.moveTo(-45, 18);
  ctx.lineTo(25, 18);
  ctx.quadraticCurveTo(55, 16, 52, 0);
  ctx.quadraticCurveTo(46, -14, 25, -16);
  ctx.lineTo(-45, -16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Blue Cheatline
  ctx.fillStyle = "#2563EB";
  ctx.beginPath();
  ctx.moveTo(-45, 3);
  ctx.lineTo(38, 3);
  ctx.quadraticCurveTo(48, 2, 45, -4);
  ctx.lineTo(-45, -4);
  ctx.closePath();
  ctx.fill();

  // Windshield
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.moveTo(14, -14);
  ctx.lineTo(32, -14);
  ctx.quadraticCurveTo(40, -10, 36, -3);
  ctx.lineTo(14, -3);
  ctx.closePath();
  ctx.fill();

  // Headlights
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.ellipse(47, 8, 4, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Windows
  ctx.fillStyle = "#334155";
  for (let wx = -34; wx <= -2; wx += 16) {
    ctx.roundRect(wx, -12, 10, 7, 2);
    ctx.fill();
  }
}

// 🌸 Hoa Anh Đào Sakura Runner
function drawMascotSakura(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Leaf Feet
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#10B981";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#10B981";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // 5 Sakura Petals
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
    ctx.save();
    ctx.translate(Math.cos(angle) * 14, Math.sin(angle) * 14);
    ctx.rotate(angle);
    ctx.fillStyle = "#F472B6";
    ctx.beginPath();
    ctx.ellipse(0, -14, 14, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FBCFE8";
    ctx.beginPath();
    ctx.ellipse(0, -10, 9, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Center
  ctx.fillStyle = "#FDF2F8";
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();

  // Eyes & Blush
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-6, -2, 3, 0, Math.PI * 2);
  ctx.arc(6, -2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(236, 72, 153, 0.5)";
  ctx.beginPath();
  ctx.arc(-11, 3, 4, 0, Math.PI * 2);
  ctx.arc(11, 3, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 2, 3, 0.1, Math.PI - 0.1);
  ctx.stroke();
}

// 🔴 Búp Bê Daruma Runner
function drawMascotDaruma(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-7, 0, 14, 14, 6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-8, 9, 16, 5, 2.5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-7, 0, 14, 14, 6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-8, 9, 16, 5, 2.5);
  ctx.fill();
  ctx.restore();

  // Round Red Body
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.arc(0, 0, 36, 0, Math.PI * 2);
  ctx.fill();

  // Face Oval
  ctx.fillStyle = "#FFFBEB";
  ctx.beginPath();
  ctx.ellipse(2, -8, 24, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.moveTo(-16, -18); ctx.lineTo(-4, -20); ctx.lineTo(-8, -14); ctx.closePath();
  ctx.moveTo(8, -20); ctx.lineTo(20, -18); ctx.lineTo(12, -14); ctx.closePath();
  ctx.fill();

  // Eyes & Glints
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, -8, 5, 0, Math.PI * 2);
  ctx.arc(12, -8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-6, -10, 2, 0, Math.PI * 2);
  ctx.arc(14, -10, 2, 0, Math.PI * 2);
  ctx.fill();

  // Mustache
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(2, 2, 6, 0, Math.PI);
  ctx.fill();

  // Gold Crest
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(2, 20, 10, 0, Math.PI * 2);
  ctx.fill();
}

// 🐱 Mèo Thần Tài Maneki-neko Runner
function drawMascotManekineko(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Tail
  ctx.save();
  ctx.translate(-38, 2);
  ctx.rotate(tailWag);
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.roundRect(-16, -6, 18, 12, 6);
  ctx.fill();
  ctx.restore();

  // Running Legs
  ctx.save();
  ctx.translate(-20, 25);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 16, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 25);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 16, 6);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(0, 4, 30, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Patches
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.ellipse(-16, -2, 10, 14, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.ellipse(14, 6, 8, 12, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Red Collar with Gold Bell
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, -6, 20, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(0, 12, 6, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(2, -22, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(-16, -38); ctx.lineTo(-8, -52); ctx.lineTo(2, -40); ctx.closePath();
  ctx.moveTo(6, -40); ctx.lineTo(16, -52); ctx.lineTo(24, -38); ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.moveTo(-12, -39); ctx.lineTo(-8, -48); ctx.lineTo(-2, -40); ctx.closePath();
  ctx.moveTo(10, -40); ctx.lineTo(16, -48); ctx.lineTo(20, -39); ctx.closePath();
  ctx.fill();

  // Beckoning Paw
  ctx.save();
  ctx.translate(26, -18);
  ctx.rotate(-0.3 + Math.sin(legSwing * 2) * 0.2);
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-6, -16, 14, 24, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.arc(1, -10, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Face
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-6, -24, 3.5, 0, Math.PI * 2);
  ctx.arc(10, -24, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#64748B";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-14, -20); ctx.lineTo(-24, -22);
  ctx.moveTo(-14, -17); ctx.lineTo(-24, -17);
  ctx.moveTo(18, -20); ctx.lineTo(28, -22);
  ctx.moveTo(18, -17); ctx.lineTo(28, -17);
  ctx.stroke();
}

// 🍣 Sushi Cá Hồi Runner
function drawMascotSushi(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Feet
  ctx.save();
  ctx.translate(-18, 25);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#EA580C";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-7, 9, 14, 5, 2.5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 25);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#EA580C";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-7, 9, 14, 5, 2.5);
  ctx.fill();
  ctx.restore();

  // Rice Base
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-36, 0, 72, 26, 12);
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Salmon
  ctx.fillStyle = "#FB923C";
  ctx.beginPath();
  ctx.roundRect(-42, -18, 84, 26, 12);
  ctx.fill();

  // Fat Marbling
  ctx.strokeStyle = "#FFF7ED";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-32, -18); ctx.lineTo(-18, 8);
  ctx.moveTo(-12, -18); ctx.lineTo(2, 8);
  ctx.moveTo(8, -18); ctx.lineTo(22, 8);
  ctx.stroke();

  // Seaweed Belt
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.roundRect(-8, -20, 16, 46, 3);
  ctx.fill();

  // Face
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-20, 12, 3, 0, Math.PI * 2);
  ctx.arc(20, 12, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(244, 63, 94, 0.4)";
  ctx.beginPath();
  ctx.arc(-26, 15, 4, 0, Math.PI * 2);
  ctx.arc(26, 15, 4, 0, Math.PI * 2);
  ctx.fill();
}

// 🍜 Bát Mì Ramen Runner
function drawMascotRamen(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Bowl
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.moveTo(-38, -4);
  ctx.quadraticCurveTo(-36, 22, -16, 26);
  ctx.lineTo(16, 26);
  ctx.quadraticCurveTo(36, 22, 38, -4);
  ctx.closePath();
  ctx.fill();

  // Rim & Broth
  ctx.fillStyle = "#B91C1C";
  ctx.beginPath();
  ctx.ellipse(0, -4, 40, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.ellipse(0, -4, 36, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Noodles
  ctx.strokeStyle = "#FDE047";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-22, -6); ctx.quadraticCurveTo(-14, -14, -6, -6);
  ctx.moveTo(-6, -6); ctx.quadraticCurveTo(2, -14, 10, -6);
  ctx.moveTo(10, -6); ctx.quadraticCurveTo(18, -14, 26, -6);
  ctx.stroke();

  // Narutomaki Swirl
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-14, -6, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#EC4899";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-14, -6, 4, 0, Math.PI * 1.5);
  ctx.stroke();

  // Egg
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(14, -6, 8, 6, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.arc(14, -6, 4, 0, Math.PI * 2);
  ctx.fill();

  // Chopsticks
  ctx.strokeStyle = "#78350F";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(18, -26); ctx.lineTo(-24, -2);
  ctx.moveTo(24, -26); ctx.lineTo(-20, 0);
  ctx.stroke();

  // Face
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-10, 12, 3, 0, Math.PI * 2);
  ctx.arc(10, 12, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
  ctx.beginPath();
  ctx.arc(-16, 15, 3.5, 0, Math.PI * 2);
  ctx.arc(16, 15, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🍙 Cơm Nắm Onigiri Runner
function drawMascotOnigiri(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Feet
  ctx.save();
  ctx.translate(-15, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#0F172A";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(15, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#0F172A";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Rice Triangle
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.quadraticCurveTo(34, 18, 28, 24);
  ctx.quadraticCurveTo(0, 26, -28, 24);
  ctx.quadraticCurveTo(-34, 18, 0, -32);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Nori Seaweed
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.roundRect(-16, 4, 32, 22, 6);
  ctx.fill();

  // Face
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-10, -6, 3.5, 0, Math.PI * 2);
  ctx.arc(10, -6, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(244, 63, 94, 0.45)";
  ctx.beginPath();
  ctx.arc(-16, -1, 5, 0, Math.PI * 2);
  ctx.arc(16, -1, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -2, 4, 0.1, Math.PI - 0.1);
  ctx.stroke();
}

// 🥷 Chibi Ninja Runner
function drawMascotNinja(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Speed lines
  ctx.strokeStyle = "rgba(100, 116, 139, 0.45)";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-45, 0); ctx.lineTo(-70, 0);
  ctx.moveTo(-40, 14); ctx.lineTo(-65, 14);
  ctx.moveTo(-48, -14); ctx.lineTo(-72, -14);
  ctx.stroke();

  // Arms Backwards (Naruto Sprint)
  ctx.strokeStyle = "#1E293B";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-10, -8); ctx.lineTo(-42, -4);
  ctx.stroke();

  // Legs
  ctx.save();
  ctx.translate(-18, 24);
  ctx.rotate(-legSwing * 0.9);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 24);
  ctx.rotate(legSwing * 0.9);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-30, -12, 60, 40, 18);
  ctx.fill();

  // Red Belt
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.roundRect(-31, 8, 62, 7, 3);
  ctx.fill();

  // Head
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(14, -22, 24, 0, Math.PI * 2);
  ctx.fill();

  // Face Slit
  ctx.fillStyle = "#FED7AA";
  ctx.beginPath();
  ctx.roundRect(10, -28, 26, 14, 6);
  ctx.fill();

  // Eyes
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(18, -22, 3.5, 0, Math.PI * 2);
  ctx.arc(28, -22, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Headband
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.roundRect(0, -38, 38, 8, 3);
  ctx.fill();
  ctx.fillStyle = "#94A3B8";
  ctx.beginPath();
  ctx.roundRect(14, -37, 16, 6, 2);
  ctx.fill();

  // Trailing Ribbon
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -34); ctx.quadraticCurveTo(-18, -40, -32, -32);
  ctx.moveTo(0, -32); ctx.quadraticCurveTo(-16, -34, -28, -26);
  ctx.stroke();
}

// ⚔️ Samurai Runner
function drawMascotSamurai(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Legs
  ctx.save();
  ctx.translate(-20, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  // Armor Body (Red lacquered)
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.roundRect(-30, -10, 60, 42, 18);
  ctx.fill();

  // Gold Armor Plates
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.roundRect(-24, 4, 48, 8, 4);
  ctx.roundRect(-20, 16, 40, 8, 4);
  ctx.fill();

  // Head & Helmet (Kabuto)
  ctx.fillStyle = "#FED7AA";
  ctx.beginPath();
  ctx.arc(6, -20, 20, 0, Math.PI * 2);
  ctx.fill();

  // Black Helmet Bowl
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(6, -26, 23, Math.PI, 0);
  ctx.fill();

  // Golden Crescent Crest (Maedate)
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.arc(6, -38, 14, 0.4, Math.PI - 0.4);
  ctx.quadraticCurveTo(6, -34, 18, -32);
  ctx.closePath();
  ctx.fill();

  // Eyes & Determined Mouth
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(0, -18, 3.5, 0, Math.PI * 2);
  ctx.arc(14, -18, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(2, -10); ctx.lineTo(12, -10);
  ctx.stroke();
}

// 🐕 Shiba Inu Khăn Xanh Runner
function drawMascotShiba(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Curled Donut Tail
  ctx.save();
  ctx.translate(-42, -12);
  ctx.rotate(tailWag);
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFF7ED";
  ctx.beginPath();
  ctx.arc(3, 2, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Legs
  ctx.save();
  ctx.translate(-24, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#C2410C";
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#C2410C";
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.roundRect(-38, -10, 76, 42, 20);
  ctx.fill();

  // White Belly
  ctx.fillStyle = "#FFF7ED";
  ctx.beginPath();
  ctx.roundRect(-16, 6, 40, 24, 10);
  ctx.fill();

  // Green Bandana
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.moveTo(14, -12); ctx.lineTo(32, -4); ctx.lineTo(20, 14); ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.arc(32, -18, 26, 0, Math.PI * 2);
  ctx.fill();

  // White Cheeks
  ctx.fillStyle = "#FFF7ED";
  ctx.beginPath();
  ctx.ellipse(38, -12, 16, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.fillStyle = "#C2410C";
  ctx.beginPath();
  ctx.moveTo(18, -44); ctx.lineTo(30, -42); ctx.lineTo(24, -24); ctx.closePath();
  ctx.fill();

  // Eyes & Nose
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(34, -22, 4, 0, Math.PI * 2);
  ctx.arc(48, -14, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrow Dots
  ctx.fillStyle = "#FFF7ED";
  ctx.beginPath();
  ctx.arc(28, -29, 3, 0, Math.PI * 2);
  ctx.arc(38, -29, 3, 0, Math.PI * 2);
  ctx.fill();
}

// 🦊 Cáo Kitsune Thần Đạo Runner
function drawMascotKitsune(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Big Fluffy White Tail with Red Tip
  ctx.save();
  ctx.translate(-42, -16);
  ctx.rotate(tailWag);
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 16, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.arc(-16, -8, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Running Legs
  ctx.save();
  ctx.translate(-22, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-6, 0, 12, 26, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-6, 0, 12, 26, 6);
  ctx.fill();
  ctx.restore();

  // White Body
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-36, -10, 72, 40, 20);
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Head
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(30, -18, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Fox Ears with Crimson Markings
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(18, -44); ctx.lineTo(28, -50); ctx.lineTo(24, -26); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.moveTo(22, -44); ctx.lineTo(28, -50); ctx.lineTo(24, -36); ctx.closePath();
  ctx.fill();

  // Fox Slit Eyes & Crimson Mask Whisker Lines
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(34, -20); ctx.lineTo(44, -18);
  ctx.moveTo(36, -15); ctx.lineTo(46, -12);
  ctx.stroke();
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(34, -20, 3.5, 0, Math.PI * 2);
  ctx.arc(46, -12, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🎏 Cờ Cá Chép Koinobori Runner
function drawMascotKoinobori(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Fins / Feet
  ctx.save();
  ctx.translate(-16, 24);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#0284C7";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 24);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#0284C7";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Streamer Tail
  ctx.fillStyle = "#0284C7";
  ctx.beginPath();
  ctx.moveTo(-36, -8); ctx.lineTo(-58, -18); ctx.lineTo(-48, 0); ctx.lineTo(-58, 18); ctx.lineTo(-36, 8);
  ctx.closePath();
  ctx.fill();

  // Fish Torpedo Body (Cyan/Blue)
  ctx.fillStyle = "#38BDF8";
  ctx.beginPath();
  ctx.roundRect(-36, -16, 72, 32, 16);
  ctx.fill();

  // Scales Pattern
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2.5;
  for (let sc = -20; sc <= 10; sc += 12) {
    ctx.beginPath();
    ctx.arc(sc, -4, 6, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sc, 4, 6, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  }

  // Big Round Fish Eye
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(24, -4, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(25, -4, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🍡 Bánh Dango 3 Màu Runner
function drawMascotDango(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Running Feet
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#16A34A";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#16A34A";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Skewer Stick
  ctx.strokeStyle = "#B45309";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-42, 24); ctx.lineTo(42, -24);
  ctx.stroke();

  // 3 Dango Balls: Green, White, Pink
  const dangos = [
    { x: -22, y: 12, color: "#86EFAC", border: "#22C55E" },
    { x: 0, y: 0, color: "#FFFFFF", border: "#E2E8F0" },
    { x: 22, y: -12, color: "#FBCFE8", border: "#EC4899" },
  ];

  dangos.forEach((d) => {
    ctx.fillStyle = d.color;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = d.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Cute Face on each dango
    ctx.fillStyle = "#0F172A";
    ctx.beginPath();
    ctx.arc(d.x - 4, d.y - 2, 2.2, 0, Math.PI * 2);
    ctx.arc(d.x + 4, d.y - 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });
}

// 🐙 Bánh Bạch Tuộc Takoyaki Runner
function drawMascotTakoyaki(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#EA580C";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#EA580C";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Golden Ball Body
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fill();

  // Dark Tonkatsu Brown Sauce
  ctx.fillStyle = "#78350F";
  ctx.beginPath();
  ctx.moveTo(-24, -14);
  ctx.quadraticCurveTo(0, -6, 24, -14);
  ctx.quadraticCurveTo(28, 4, 18, 10);
  ctx.quadraticCurveTo(0, 8, -18, 10);
  ctx.closePath();
  ctx.fill();

  // Creamy Mayo Zigzag
  ctx.strokeStyle = "#FEF08A";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-18, -4); ctx.lineTo(-6, 2); ctx.lineTo(6, -4); ctx.lineTo(18, 2);
  ctx.stroke();

  // Cute Octopus Tentacle Poking Out!
  ctx.strokeStyle = "#E11D48";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(16, -20);
  ctx.quadraticCurveTo(34, -36, 42, -22);
  ctx.stroke();

  // Face
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, 8, 3, 0, Math.PI * 2);
  ctx.arc(8, 8, 3, 0, Math.PI * 2);
  ctx.fill();
}

// 🐟 Bánh Cá Taiyaki Runner
function drawMascotTaiyaki(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-15, 25);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(15, 25);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Tail Fin
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.moveTo(-32, 0); ctx.lineTo(-52, -18); ctx.lineTo(-44, 0); ctx.lineTo(-52, 18);
  ctx.closePath();
  ctx.fill();

  // Golden Waffle Body
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.roundRect(-32, -18, 68, 36, 18);
  ctx.fill();
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Scales & Fin
  ctx.beginPath();
  ctx.arc(-4, -2, 6, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(8, -2, 6, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  // Waffle Eye & Smiling Mouth
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(22, -6, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(26, 2, 4, 0.2, Math.PI - 0.2);
  ctx.stroke();
}

// 🕊️ Hạc Giấy Origami Runner
function drawMascotOrigami(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Little Feet
  ctx.save();
  ctx.translate(-14, 24);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#0284C7";
  ctx.roundRect(-5, 0, 10, 14, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 24);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#0284C7";
  ctx.roundRect(-5, 0, 10, 14, 4);
  ctx.fill();
  ctx.restore();

  // Geometric Crane Body
  ctx.fillStyle = "#38BDF8";
  ctx.beginPath();
  ctx.moveTo(0, -18); ctx.lineTo(36, 4); ctx.lineTo(0, 16); ctx.lineTo(-36, 4);
  ctx.closePath();
  ctx.fill();

  // Folded Wings
  ctx.fillStyle = "#0EA5E9";
  ctx.beginPath();
  ctx.moveTo(0, -18); ctx.lineTo(-18, -44); ctx.lineTo(-12, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#7DD3FC";
  ctx.beginPath();
  ctx.moveTo(0, -18); ctx.lineTo(24, -40); ctx.lineTo(12, 0);
  ctx.closePath();
  ctx.fill();

  // Crane Neck & Beak
  ctx.fillStyle = "#0284C7";
  ctx.beginPath();
  ctx.moveTo(18, 4); ctx.lineTo(44, -14); ctx.lineTo(52, -10); ctx.lineTo(30, 8);
  ctx.closePath();
  ctx.fill();
}

// 🗼 Tháp Tokyo Tower Runner
function drawMascotTokyoTower(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Lattice Tower Legs
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-28, 22); ctx.lineTo(-8, -10);
  ctx.moveTo(28, 22); ctx.lineTo(8, -10);
  ctx.moveTo(-20, 8); ctx.lineTo(20, 8);
  ctx.stroke();

  // Main Observatory Deck
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-16, -16, 32, 12, 4);
  ctx.fill();
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top Spire
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-6, -16); ctx.lineTo(0, -48); ctx.lineTo(6, -16);
  ctx.stroke();
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.arc(0, -50, 4, 0, Math.PI * 2);
  ctx.fill();

  // Face on Observatory
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-5, -10, 2.5, 0, Math.PI * 2);
  ctx.arc(5, -10, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🏯 Lâu Đài Himeji Runner
function drawMascotCastle(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#64748B";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#64748B";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Stone Base
  ctx.fillStyle = "#64748B";
  ctx.beginPath();
  ctx.moveTo(-32, 22); ctx.lineTo(32, 22); ctx.lineTo(26, 8); ctx.lineTo(-26, 8);
  ctx.closePath();
  ctx.fill();

  // White Keep Walls
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-22, -18, 44, 28, 4);
  ctx.fill();

  // Tiered Grey Curved Roofs
  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.moveTo(-30, 8); ctx.quadraticCurveTo(0, 4, 30, 8); ctx.lineTo(24, 2); ctx.quadraticCurveTo(0, 0, -24, 2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-24, -6); ctx.quadraticCurveTo(0, -10, 24, -6); ctx.lineTo(18, -12); ctx.quadraticCurveTo(0, -14, -18, -12);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-16, -18); ctx.quadraticCurveTo(0, -24, 16, -18); ctx.lineTo(0, -32);
  ctx.closePath();
  ctx.fill();

  // Cute Face on White Wall
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-7, -1, 3, 0, Math.PI * 2);
  ctx.arc(7, -1, 3, 0, Math.PI * 2);
  ctx.fill();
}

// 🦌 Hươu Đền Nara Runner
function drawMascotNaraDeer(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Hooves
  ctx.save();
  ctx.translate(-20, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#92400E";
  ctx.roundRect(-6, 0, 12, 26, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#92400E";
  ctx.roundRect(-6, 0, 12, 26, 6);
  ctx.fill();
  ctx.restore();

  // Fawn Body
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.roundRect(-34, -10, 68, 40, 20);
  ctx.fill();

  // White Spots on Back
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-14, 0, 3, 0, Math.PI * 2);
  ctx.arc(-4, -4, 3, 0, Math.PI * 2);
  ctx.arc(6, 0, 3, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.arc(28, -18, 22, 0, Math.PI * 2);
  ctx.fill();

  // Antlers
  ctx.strokeStyle = "#78350F";
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(22, -36); ctx.lineTo(18, -50); ctx.lineTo(12, -44);
  ctx.moveTo(18, -50); ctx.lineTo(24, -56);
  ctx.stroke();

  // Big Gentle Eye
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(32, -18, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(33, -20, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

// 🐒 Khỉ Tuyết Onsen Runner
function drawMascotSnowMonkey(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Legs
  ctx.save();
  ctx.translate(-18, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#78716C";
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#78716C";
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  // Fluffy Body
  ctx.fillStyle = "#A8A29E";
  ctx.beginPath();
  ctx.roundRect(-34, -10, 68, 40, 20);
  ctx.fill();

  // Head
  ctx.fillStyle = "#A8A29E";
  ctx.beginPath();
  ctx.arc(14, -18, 24, 0, Math.PI * 2);
  ctx.fill();

  // Bright Red Onsen Face
  ctx.fillStyle = "#F87171";
  ctx.beginPath();
  ctx.ellipse(20, -18, 16, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes & Smile
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(16, -20, 3, 0, Math.PI * 2);
  ctx.arc(26, -20, 3, 0, Math.PI * 2);
  ctx.fill();

  // White Folded Onsen Towel on Head
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(4, -44, 24, 8, 3);
  ctx.fill();
}

// 🪴 Cây Bonsai Runner
function drawMascotBonsai(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Ceramic Pot (Teal / Blue)
  ctx.fillStyle = "#0284C7";
  ctx.beginPath();
  ctx.roundRect(-26, 8, 52, 18, 6);
  ctx.fill();

  // Gnarled Brown Trunk
  ctx.strokeStyle = "#78350F";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.quadraticCurveTo(-14, -10, 6, -22);
  ctx.stroke();

  // Pine Foliage Clouds (Green)
  ctx.fillStyle = "#16A34A";
  ctx.beginPath();
  ctx.arc(-16, -18, 14, 0, Math.PI * 2);
  ctx.arc(14, -28, 16, 0, Math.PI * 2);
  ctx.arc(2, -36, 12, 0, Math.PI * 2);
  ctx.fill();

  // Face on Pot
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-8, 16, 2.5, 0, Math.PI * 2);
  ctx.arc(8, 16, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🦝 Lửng Chó Tanuki Runner
function drawMascotTanuki(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-18, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#78350F";
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#78350F";
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  // Chubby Belly Body
  ctx.fillStyle = "#92400E";
  ctx.beginPath();
  ctx.roundRect(-36, -10, 72, 42, 21);
  ctx.fill();

  // White Belly
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.ellipse(0, 8, 22, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Straw Hat (Kasa) on Head
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.moveTo(-32, -26); ctx.lineTo(32, -26); ctx.lineTo(0, -48);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Black Eye Mask
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.ellipse(-10, -18, 10, 6, 0.2, 0, Math.PI * 2);
  ctx.ellipse(10, -18, 10, 6, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Eyes & Nose
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-10, -18, 2.5, 0, Math.PI * 2);
  ctx.arc(10, -18, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(0, -13, 3, 0, Math.PI * 2);
  ctx.fill();
}

// 🤖 Gundam Mecha Robot Runner
function drawMascotMecha(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Thruster Feet
  ctx.save();
  ctx.translate(-18, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 24, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 24, 5);
  ctx.fill();
  ctx.restore();

  // Mecha Torso (Blue & White)
  ctx.fillStyle = "#2563EB";
  ctx.beginPath();
  ctx.roundRect(-28, -8, 56, 38, 8);
  ctx.fill();

  // White Helmet Head
  ctx.fillStyle = "#F8FAFC";
  ctx.beginPath();
  ctx.roundRect(-20, -38, 40, 32, 6);
  ctx.fill();

  // Gold V-Fin Antenna
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.moveTo(0, -32); ctx.lineTo(-28, -56); ctx.lineTo(-14, -36);
  ctx.moveTo(0, -32); ctx.lineTo(28, -56); ctx.lineTo(14, -36);
  ctx.fill();

  // Green Visor Eyes
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.roundRect(-14, -26, 28, 7, 2);
  ctx.fill();
}

// 🍵 Bát Trà Matcha Runner
function drawMascotMatcha(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#15803D";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#15803D";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Ceramic Chawan Bowl
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.moveTo(-34, -4);
  ctx.quadraticCurveTo(-32, 22, -14, 26);
  ctx.lineTo(14, 26);
  ctx.quadraticCurveTo(32, 22, 34, -4);
  ctx.closePath();
  ctx.fill();

  // Rich Matcha Foam (Vibrant Green)
  ctx.fillStyle = "#22C55E";
  ctx.beginPath();
  ctx.ellipse(0, -4, 32, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Steam Swirl
  ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-14, -24, -4, -34);
  ctx.moveTo(6, -12); ctx.quadraticCurveTo(14, -22, 6, -32);
  ctx.stroke();

  // Face
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-8, 12, 2.8, 0, Math.PI * 2);
  ctx.arc(8, 12, 2.8, 0, Math.PI * 2);
  ctx.fill();
}

// 🦖 Quái Thú Godzilla (Chibi Kaiju Runner)
function drawMascotGodzilla(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Tail with glowing turquoise spikes
  ctx.save();
  ctx.translate(-26, 8);
  ctx.rotate(tailWag);
  ctx.strokeStyle = "#065F46";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.quadraticCurveTo(-18, -12, -26, 8);
  ctx.stroke();
  ctx.fillStyle = "#38BDF8";
  ctx.beginPath();
  ctx.moveTo(-18, -4); ctx.lineTo(-24, -14); ctx.lineTo(-12, -8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#047857";
  ctx.roundRect(-7, 0, 14, 18, 6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-4, 17, 2.5, 0, Math.PI * 2);
  ctx.arc(3, 17, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#047857";
  ctx.roundRect(-7, 0, 14, 18, 6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-4, 17, 2.5, 0, Math.PI * 2);
  ctx.arc(3, 17, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#065F46";
  ctx.beginPath();
  ctx.roundRect(-30, -16, 60, 46, 20);
  ctx.fill();

  // Cyan Dorsal Plates on Back
  ctx.fillStyle = "#38BDF8";
  for (let sx = -22; sx <= 12; sx += 12) {
    ctx.beginPath();
    ctx.moveTo(sx, -16);
    ctx.lineTo(sx + 5, -28);
    ctx.lineTo(sx + 10, -16);
    ctx.closePath();
    ctx.fill();
  }

  // Pale Underbelly
  ctx.fillStyle = "#6EE7B7";
  ctx.beginPath();
  ctx.roundRect(-16, 2, 32, 24, 12);
  ctx.fill();

  // Anime Eyes
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(-8, -4, 4.5, 0, Math.PI * 2);
  ctx.arc(10, -4, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, -4, 2.5, 0, Math.PI * 2);
  ctx.arc(10, -4, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Little White Fangs
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(-4, 4); ctx.lineTo(-2, 8); ctx.lineTo(0, 4);
  ctx.moveTo(4, 4); ctx.lineTo(6, 8); ctx.lineTo(8, 4);
  ctx.fill();
}

// 🍤 Tôm Tempura Giòn (Crunchy Golden Ebi Fry)
function drawMascotTempura(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Red Tail Fan sticking out at top left
  ctx.save();
  ctx.translate(-22, -18);
  ctx.rotate(-0.4);
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(-18, -14); ctx.lineTo(-10, -4);
  ctx.lineTo(-20, 2); ctx.lineTo(-4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Running Sneakers
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-7, 9, 14, 5, 2.5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.roundRect(-7, 9, 14, 5, 2.5);
  ctx.fill();
  ctx.restore();

  // Golden Fried Batter Body
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.ellipse(2, 6, 26, 20, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Panko Crumb Highlights
  ctx.fillStyle = "#FDE68A";
  ctx.beginPath();
  ctx.arc(-8, -2, 4, 0, Math.PI * 2);
  ctx.arc(8, 12, 3.5, 0, Math.PI * 2);
  ctx.arc(14, -2, 3, 0, Math.PI * 2);
  ctx.arc(-14, 10, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Eyes & Cheeks
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-2, 4, 3, 0, Math.PI * 2);
  ctx.arc(12, 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(244, 63, 94, 0.5)";
  ctx.beginPath();
  ctx.arc(-8, 9, 3.5, 0, Math.PI * 2);
  ctx.arc(18, 9, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🍱 Hộp Cơm Bento Runner
function drawMascotBento(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Black Lacquer Box
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-34, -12, 68, 38, 8);
  ctx.fill();
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Compartments: Onigiri (Left)
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(-18, -6); ctx.lineTo(-10, 6); ctx.lineTo(-26, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(-19, 0, 5, 6);

  // Tamagoyaki Rolled Egg (Top Right)
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.roundRect(4, -8, 12, 8, 2);
  ctx.fill();

  // Octopus Wiener (Bottom Right)
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(10, 10, 5, 0, Math.PI * 2);
  ctx.fill();
}

// 🍥 Chả Cá Xoắn Narutomaki Runner
function drawMascotNarutomaki(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Sneakers
  ctx.save();
  ctx.translate(-14, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#EC4899";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#EC4899";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // White Fluted Fish Cake Circle
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#FBCFE8";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Iconic Pink Spiral Swirl
  ctx.strokeStyle = "#EC4899";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 3.5; a += 0.2) {
    const r = 2.5 + a * 3.5;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (a === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Cute Eyes & Blush
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, -4, 2.5, 0, Math.PI * 2);
  ctx.arc(8, -4, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(236, 72, 153, 0.4)";
  ctx.beginPath();
  ctx.arc(-14, 0, 3.5, 0, Math.PI * 2);
  ctx.arc(14, 0, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🍢 Xiên Oden Nóng Hổi Runner
function drawMascotOden(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-12, 27);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(12, 27);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  // Bamboo Skewer (Vertical)
  ctx.strokeStyle = "#B45309";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -32); ctx.lineTo(0, 26);
  ctx.stroke();

  // Top: Konjac Triangle
  ctx.fillStyle = "#94A3B8";
  ctx.beginPath();
  ctx.moveTo(0, -30); ctx.lineTo(-14, -10); ctx.lineTo(14, -10);
  ctx.closePath();
  ctx.fill();

  // Middle: Round Egg / Daikon (Golden)
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();

  // Bottom: Chikuwa Fishcake Tube
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.roundRect(-12, 13, 24, 11, 4);
  ctx.fill();

  // Face on middle piece
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-5, 0, 2.5, 0, Math.PI * 2);
  ctx.arc(5, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🍲 Nồi Lẩu Nabe Runner
function drawMascotNabe(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#B45309";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#B45309";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Clay Donabe Pot
  ctx.fillStyle = "#78350F";
  ctx.beginPath();
  ctx.roundRect(-32, 0, 64, 26, [0, 0, 14, 14]);
  ctx.fill();

  // Broth Fill
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shiitake Mushroom with Star Cut
  ctx.fillStyle = "#451A03";
  ctx.beginPath();
  ctx.arc(-10, -2, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-10, -7); ctx.lineTo(-10, 3);
  ctx.moveTo(-15, -2); ctx.lineTo(-5, -2);
  ctx.stroke();

  // Tofu Cube
  ctx.fillStyle = "#FEF9C3";
  ctx.beginPath();
  ctx.roundRect(6, -6, 12, 10, 2);
  ctx.fill();

  // Steam
  ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -12); ctx.quadraticCurveTo(-14, -22, -6, -30);
  ctx.moveTo(8, -12); ctx.quadraticCurveTo(14, -22, 6, -30);
  ctx.stroke();
}

// 🕹️ Máy Game Thùng Arcade Runner
function drawMascotArcade(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#3B82F6";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#3B82F6";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Cabinet Body (Retro Violet-Blue)
  ctx.fillStyle = "#1E1B4B";
  ctx.beginPath();
  ctx.roundRect(-24, -26, 48, 52, 8);
  ctx.fill();
  ctx.strokeStyle = "#38BDF8";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Cyan CRT Screen
  ctx.fillStyle = "#0284C7";
  ctx.beginPath();
  ctx.roundRect(-18, -20, 36, 22, 4);
  ctx.fill();

  // Pixel Eyes on Screen
  ctx.fillStyle = "#FDE047";
  ctx.fillRect(-10, -12, 5, 5);
  ctx.fillRect(5, -12, 5, 5);

  // Joystick & Buttons Panel
  ctx.fillStyle = "#4338CA";
  ctx.fillRect(-22, 6, 44, 12);
  // Red Joystick Ball
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(-10, 9, 3.5, 0, Math.PI * 2);
  ctx.fill();
  // Buttons
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.arc(4, 9, 2.5, 0, Math.PI * 2);
  ctx.arc(12, 9, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🎐 Chuông Gió Thủy Tinh Furin Runner
function drawMascotFurin(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Feet
  ctx.save();
  ctx.translate(-12, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#38BDF8";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(12, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#38BDF8";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  // Glass Bell Dome
  ctx.fillStyle = "rgba(56, 189, 248, 0.4)";
  ctx.beginPath();
  ctx.arc(0, -2, 24, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#0284C7";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Red Goldfish Print on Glass
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.ellipse(-4, -10, 6, 3.5, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Fluttering Paper Strip (Tanzaku) trailing in wind
  ctx.save();
  ctx.translate(0, 0);
  ctx.rotate(tailWag * 0.8);
  ctx.strokeStyle = "#64748B";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(0, 10);
  ctx.stroke();
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.roundRect(-5, 10, 10, 18, 2);
  ctx.fill();
  ctx.restore();

  // Eyes on Glass
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, -6, 2.5, 0, Math.PI * 2);
  ctx.arc(8, -6, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🤼 Võ Sĩ Sumo Runner
function drawMascotSumo(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-16, 26);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#FED7AA";
  ctx.roundRect(-7, 0, 14, 15, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 26);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#FED7AA";
  ctx.roundRect(-7, 0, 14, 15, 6);
  ctx.fill();
  ctx.restore();

  // Chunky Beige Body
  ctx.fillStyle = "#FED7AA";
  ctx.beginPath();
  ctx.arc(0, 6, 26, 0, Math.PI * 2);
  ctx.fill();

  // Mawashi Belt (Purple/Black)
  ctx.fillStyle = "#4C1D95";
  ctx.fillRect(-22, 10, 44, 10);
  ctx.fillStyle = "#E9D5FF";
  ctx.fillRect(-6, 12, 12, 14);

  // Chonmage Topknot Hair
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(0, -18, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-3, -28, 6, 12);

  // Eyes & Rosy Cheeks
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, -4, 2.8, 0, Math.PI * 2);
  ctx.arc(8, -4, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(244, 63, 94, 0.5)";
  ctx.beginPath();
  ctx.arc(-14, 2, 4, 0, Math.PI * 2);
  ctx.arc(14, 2, 4, 0, Math.PI * 2);
  ctx.fill();
}

// 👘 Nàng Geisha Kimono Runner
function drawMascotGeisha(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Geta Sandals
  ctx.save();
  ctx.translate(-12, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-5, 0, 10, 14, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(12, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-5, 0, 10, 14, 4);
  ctx.fill();
  ctx.restore();

  // Purple Kimono Robe
  ctx.fillStyle = "#9333EA";
  ctx.beginPath();
  ctx.roundRect(-24, 0, 48, 26, [8, 8, 0, 0]);
  ctx.fill();

  // Crimson Obi Sash
  ctx.fillStyle = "#DC2626";
  ctx.fillRect(-20, 6, 40, 8);
  ctx.fillStyle = "#FACC15";
  ctx.fillRect(-5, 8, 10, 4);

  // Ornate Black Hair & Head
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(0, -16, 20, 0, Math.PI * 2);
  ctx.fill();

  // White Powdered Face
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, -12, 14, 0, Math.PI * 2);
  ctx.fill();

  // Kanzashi Floral Hair Ornament
  ctx.fillStyle = "#EC4899";
  ctx.beginPath();
  ctx.arc(15, -24, 5, 0, Math.PI * 2);
  ctx.fill();

  // Elegant Eyes & Crimson Lip
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-5, -12, 1.8, 0, Math.PI * 2);
  ctx.arc(5, -12, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(0, -6, 2, 0, Math.PI * 2);
  ctx.fill();
}

// 🏮 Đèn Lồng Đỏ Chouchin Runner
function drawMascotChouchin(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Black Top & Bottom Wooden Caps
  ctx.fillStyle = "#1E293B";
  ctx.roundRect(-16, -26, 32, 7, 3);
  ctx.fill();
  ctx.roundRect(-16, 19, 32, 7, 3);
  ctx.fill();

  // Crimson Oval Paper Lantern Body
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.roundRect(-24, -20, 48, 40, 16);
  ctx.fill();

  // Ribbed Horizontal Rings
  ctx.strokeStyle = "#991B1B";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, -10); ctx.lineTo(22, -10);
  ctx.moveTo(-24, 0); ctx.lineTo(24, 0);
  ctx.moveTo(-22, 10); ctx.lineTo(22, 10);
  ctx.stroke();

  // Happy Anime Eyes on Lantern
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, -2, 3, 0, Math.PI * 2);
  ctx.arc(8, -2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(254, 202, 202, 0.7)";
  ctx.beginPath();
  ctx.arc(-14, 3, 3.5, 0, Math.PI * 2);
  ctx.arc(14, 3, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

// 👺 Quỷ Mũi Dài Tengu Runner
function drawMascotTengu(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Geta Sandals
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#B45309";
  ctx.roundRect(-6, 0, 12, 14, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#B45309";
  ctx.roundRect(-6, 0, 12, 14, 4);
  ctx.fill();
  ctx.restore();

  // Red Face
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();

  // Iconic Long Nose Pointing Right
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.roundRect(14, -6, 26, 12, 6);
  ctx.fill();
  ctx.strokeStyle = "#991B1B";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Black Tokin Hat on Forehead
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.roundRect(-10, -28, 20, 10, 3);
  ctx.fill();

  // Intense Eyes & White Eyebrows
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-8, -6, 4.5, 0, Math.PI * 2);
  ctx.arc(6, -6, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, -6, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -6, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// 👹 Quỷ Đỏ Sừng Vàng Oni Runner
function drawMascotOni(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-14, 26);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 26);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Red Body
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.roundRect(-24, -12, 48, 38, 16);
  ctx.fill();

  // Yellow Horns
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.moveTo(-16, -12); ctx.lineTo(-20, -28); ctx.lineTo(-10, -14);
  ctx.moveTo(16, -12); ctx.lineTo(20, -28); ctx.lineTo(10, -14);
  ctx.fill();

  // Tiger Print Loincloth
  ctx.fillStyle = "#F59E0B";
  ctx.fillRect(-20, 12, 40, 12);
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(-12, 14, 4, 8);
  ctx.fillRect(8, 14, 4, 8);

  // Cute Big Eyes & Fangs
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-8, 0, 3.5, 0, Math.PI * 2);
  ctx.arc(8, 0, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(-4, 6); ctx.lineTo(-2, 11); ctx.lineTo(0, 6);
  ctx.moveTo(4, 6); ctx.lineTo(6, 11); ctx.lineTo(8, 6);
  ctx.fill();
}

// 🎎 Búp Bê Gỗ Kokeshi Runner
function drawMascotKokeshi(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-10, 27);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#B45309";
  ctx.roundRect(-5, 0, 10, 12, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(10, 27);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#B45309";
  ctx.roundRect(-5, 0, 10, 12, 4);
  ctx.fill();
  ctx.restore();

  // Cylindrical Painted Wooden Body
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.roundRect(-16, -2, 32, 28, 8);
  ctx.fill();

  // Floral Painted Patterns on Body
  ctx.fillStyle = "#EC4899";
  ctx.beginPath();
  ctx.arc(-4, 10, 4, 0, Math.PI * 2);
  ctx.arc(6, 16, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Round Wooden Head & Bob Hair
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(0, -18, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.arc(0, -14, 11, 0, Math.PI * 2);
  ctx.fill();

  // Serene Eyes & Red Blush
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(-4, -14, 2.5, 0.2, Math.PI - 0.2);
  ctx.arc(4, -14, 2.5, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.fillStyle = "#F43F5E";
  ctx.beginPath();
  ctx.arc(-7, -10, 2.5, 0, Math.PI * 2);
  ctx.arc(7, -10, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// ☂️ Dù Giấy Wagasa Runner
function drawMascotWagasa(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-12, 26);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(12, 26);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#DC2626";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  // Wooden Shaft Handle
  ctx.strokeStyle = "#78350F";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -10); ctx.lineTo(0, 26);
  ctx.stroke();

  // Open Radial Parasol Dome
  ctx.fillStyle = "#DC2626";
  ctx.beginPath();
  ctx.arc(0, -6, 30, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();

  // White Inner Spiral Ring
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -6, 18, Math.PI, 0, false);
  ctx.stroke();

  // Bamboo Rib Lines
  ctx.strokeStyle = "#FCA5A5";
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 5; i++) {
    const ang = Math.PI + (i * Math.PI) / 5;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(Math.cos(ang) * 30, -6 + Math.sin(ang) * 30);
    ctx.stroke();
  }
}

// 🎍 Cây Tết Kadomatsu Runner
function drawMascotKadomatsu(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-12, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#15803D";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(12, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#15803D";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  // Straw Wrapped Base
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.roundRect(-18, 6, 36, 20, 6);
  ctx.fill();

  // 3 Angled Cut Green Bamboo Canes
  ctx.fillStyle = "#22C55E";
  // Left
  ctx.beginPath();
  ctx.moveTo(-14, 6); ctx.lineTo(-14, -14); ctx.lineTo(-6, -20); ctx.lineTo(-6, 6);
  ctx.fill();
  // Center (Tallest)
  ctx.beginPath();
  ctx.moveTo(-5, 6); ctx.lineTo(-5, -28); ctx.lineTo(5, -34); ctx.lineTo(5, 6);
  ctx.fill();
  // Right
  ctx.beginPath();
  ctx.moveTo(6, 6); ctx.lineTo(6, -14); ctx.lineTo(14, -8); ctx.lineTo(14, 6);
  ctx.fill();

  // Pine Needles Fan
  ctx.fillStyle = "#15803D";
  ctx.beginPath();
  ctx.arc(-16, 6, 8, 0, Math.PI * 2);
  ctx.arc(16, 6, 8, 0, Math.PI * 2);
  ctx.fill();
}

// 🎋 Trúc Điều Ước Tanabata Runner
function drawMascotTanabata(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Feet
  ctx.save();
  ctx.translate(-12, 26);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = "#16A34A";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(12, 26);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = "#16A34A";
  ctx.roundRect(-5, 0, 10, 13, 4);
  ctx.fill();
  ctx.restore();

  // Green Bamboo Stalk
  ctx.strokeStyle = "#16A34A";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, -32); ctx.lineTo(0, 26);
  ctx.stroke();

  // Golden Star Crest at Top
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.arc(0, -32, 6, 0, Math.PI * 2);
  ctx.fill();

  // Fluttering Wish Tanzaku Strips (Pink, Cyan, Yellow)
  ctx.fillStyle = "#EC4899";
  ctx.roundRect(-18, -20, 10, 16, 2);
  ctx.fill();

  ctx.fillStyle = "#06B6D4";
  ctx.roundRect(8, -14, 10, 16, 2);
  ctx.fill();

  ctx.fillStyle = "#F59E0B";
  ctx.roundRect(-14, 2, 10, 16, 2);
  ctx.fill();
}

// 🪙 Đồng Xu 5 Yên Go-en Runner
function drawMascotGoenCoin(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Sneakers
  ctx.save();
  ctx.translate(-14, 25);
  ctx.rotate(-legSwing * 0.85);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 25);
  ctx.rotate(legSwing * 0.85);
  ctx.fillStyle = "#D97706";
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.restore();

  // Shiny Golden Coin Disk
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Iconic Center Hole
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Lucky Red Mizuhiki Ribbon Bow at Top
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(-8, -24, 5, 0, Math.PI * 2);
  ctx.arc(8, -24, 5, 0, Math.PI * 2);
  ctx.fill();

  // Happy Anime Eyes on Coin
  ctx.fillStyle = "#78350F";
  ctx.beginPath();
  ctx.arc(-14, -4, 2.5, 0, Math.PI * 2);
  ctx.arc(14, -4, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🌟 Public Renderer for Mascot Selector Thumbnails (Vector Preview on Mini Canvas)
export function renderMascotThumbnail(canvas: HTMLCanvasElement, mascotType: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  // Center character with slight vertical balance
  ctx.translate(width / 2, height / 2 + 2);
  const scale = width / 95;
  ctx.scale(scale, scale);

  drawAnimatedMascot(ctx, 0, 0, mascotType, 0.45, true);
  ctx.restore();
}

// 🎌 Universal Unboxed Vector Mascot (NO BOX, NO BORDER, NO PHONE EMOJI)
function drawUniversalUnboxedMascot(
  ctx: CanvasRenderingContext2D,
  mascot: string,
  legSwing: number,
  tailWag: number,
  time: number,
  isFinished: boolean
) {
  const def = getMascotDef(mascot);

  // Dynamic ground shadow
  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  ctx.beginPath();
  const shadowScale = isFinished ? 1 : 1 + Math.sin(time * 18) * 0.15;
  ctx.ellipse(0, 36, 32 * shadowScale, 8 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Running Sneakers
  ctx.save();
  ctx.translate(-16, 25);
  ctx.rotate(-legSwing * 0.8);
  ctx.fillStyle = def.badgeBorder;
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-7, 9, 14, 5, 2.5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(16, 25);
  ctx.rotate(legSwing * 0.8);
  ctx.fillStyle = def.badgeBorder;
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 14, 5);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-7, 9, 14, 5, 2.5);
  ctx.fill();
  ctx.restore();

  // Free-standing Cartoon Body (NO BOX!)
  ctx.fillStyle = def.badgeBorder;
  ctx.beginPath();
  ctx.roundRect(-34, -14, 68, 42, 21);
  ctx.fill();

  // Softer Tummy Patch
  ctx.fillStyle = def.badgeBg;
  ctx.beginPath();
  ctx.roundRect(-18, 2, 36, 24, 12);
  ctx.fill();

  // Cute Ears
  ctx.fillStyle = def.badgeBorder;
  ctx.beginPath();
  ctx.arc(-20, -18, 12, 0, Math.PI * 2);
  ctx.arc(20, -18, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = def.badgeBg;
  ctx.beginPath();
  ctx.arc(-20, -18, 6, 0, Math.PI * 2);
  ctx.arc(20, -18, 6, 0, Math.PI * 2);
  ctx.fill();

  // Anime Eyes
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(-10, -2, 4, 0, Math.PI * 2);
  ctx.arc(10, -2, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-9, -4, 1.8, 0, Math.PI * 2);
  ctx.arc(11, -4, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Rosy Cheeks
  ctx.fillStyle = "rgba(244, 63, 94, 0.45)";
  ctx.beginPath();
  ctx.arc(-18, 4, 5, 0, Math.PI * 2);
  ctx.arc(18, 4, 5, 0, Math.PI * 2);
  ctx.fill();

  // Happy Smile
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 3, 4, 0.1, Math.PI - 0.1);
  ctx.stroke();
}

// 🐕 Jindo Dog / Shiba Runner
function drawMascotDog(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Tail
  ctx.save();
  ctx.translate(-45, -15);
  ctx.rotate(tailWag);
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.roundRect(-20, -10, 24, 14, 7);
  ctx.fill();
  ctx.restore();

  // Back Leg
  ctx.save();
  ctx.translate(-25, 25);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 28, 8);
  ctx.fill();
  ctx.restore();

  // Front Leg
  ctx.save();
  ctx.translate(20, 25);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 28, 8);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.roundRect(-40, -10, 80, 44, 20);
  ctx.fill();

  // White Belly
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.roundRect(-20, 8, 45, 22, 10);
  ctx.fill();

  // Head
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.arc(35, -20, 28, 0, Math.PI * 2);
  ctx.fill();

  // Snout (White)
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.ellipse(45, -14, 16, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nose (Black)
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(55, -16, 5, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(36, -26, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // Eye Sparkle
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(38, -28, 2, 0, Math.PI * 2);
  ctx.fill();

  // Pointy Ear
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.moveTo(22, -45);
  ctx.lineTo(35, -42);
  ctx.lineTo(26, -25);
  ctx.closePath();
  ctx.fill();

  // Pink Blush
  ctx.fillStyle = "rgba(244, 63, 94, 0.4)";
  ctx.beginPath();
  ctx.arc(30, -12, 6, 0, Math.PI * 2);
  ctx.fill();
}

// 🐱 Korean K-Cat Runner
function drawMascotCat(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Tail
  ctx.save();
  ctx.translate(-45, -18);
  ctx.rotate(tailWag);
  ctx.strokeStyle = "#94A3B8";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-20, -25, -5, -40);
  ctx.stroke();
  ctx.restore();

  // Legs
  ctx.save();
  ctx.translate(-25, 25);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#64748B";
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 25);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#64748B";
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#CBD5E1";
  ctx.beginPath();
  ctx.roundRect(-40, -10, 80, 42, 20);
  ctx.fill();

  // Head
  ctx.fillStyle = "#CBD5E1";
  ctx.beginPath();
  ctx.arc(34, -18, 26, 0, Math.PI * 2);
  ctx.fill();

  // Cat Ears
  ctx.fillStyle = "#F43F5E";
  ctx.beginPath();
  ctx.moveTo(22, -42);
  ctx.lineTo(32, -40);
  ctx.lineTo(26, -26);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(36, -22, 4, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = "#F43F5E";
  ctx.beginPath();
  ctx.arc(48, -16, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Whiskers
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(42, -14);
  ctx.lineTo(58, -18);
  ctx.moveTo(42, -10);
  ctx.lineTo(58, -8);
  ctx.stroke();
}

// 🐰 Pink Bunny Runner
function drawMascotRabbit(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Legs
  ctx.save();
  ctx.translate(-20, 24);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 24);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 26, 7);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#FDF2F8";
  ctx.beginPath();
  ctx.roundRect(-36, -8, 72, 40, 20);
  ctx.fill();
  ctx.strokeStyle = "#FBCFE8";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Fluffy Tail
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-40, 8, 12, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = "#FDF2F8";
  ctx.beginPath();
  ctx.arc(30, -18, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Long Pink Bunny Ears
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.roundRect(20, -62, 14, 44, 7);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(36, -20, 4, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = "#EC4899";
  ctx.beginPath();
  ctx.arc(46, -14, 4, 0, Math.PI * 2);
  ctx.fill();
}

// 🐧 Pororo Penguin Runner
function drawMascotPenguin(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Orange Feet
  ctx.save();
  ctx.translate(-15, 26);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(15, 26);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Penguin Black/Blue Body
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.ellipse(0, 0, 32, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Belly
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(8, 2, 20, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(18, -16, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Orange Beak
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.moveTo(26, -18);
  ctx.lineTo(44, -12);
  ctx.lineTo(26, -8);
  ctx.closePath();
  ctx.fill();

  // Flipper Wing
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.ellipse(-14, 2, 8, 20, 0.4, 0, Math.PI * 2);
  ctx.fill();
}

// 🐻 Teddy Bear Runner
function drawMascotBear(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Legs
  ctx.save();
  ctx.translate(-22, 24);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#78350F";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 26, 8);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 24);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#78350F";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 26, 8);
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = "#92400E";
  ctx.beginPath();
  ctx.roundRect(-38, -10, 76, 44, 22);
  ctx.fill();

  // Head
  ctx.fillStyle = "#92400E";
  ctx.beginPath();
  ctx.arc(32, -18, 26, 0, Math.PI * 2);
  ctx.fill();

  // Round Bear Ear
  ctx.fillStyle = "#78350F";
  ctx.beginPath();
  ctx.arc(20, -38, 11, 0, Math.PI * 2);
  ctx.fill();

  // Snout (Light Tan)
  ctx.fillStyle = "#FDE68A";
  ctx.beginPath();
  ctx.ellipse(42, -14, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(48, -16, 4, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(32, -22, 4, 0, Math.PI * 2);
  ctx.fill();
}

// 🐼 Panda Fubao Runner
function drawMascotPanda(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Black Legs
  ctx.save();
  ctx.translate(-22, 24);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 26, 8);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 24);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 26, 8);
  ctx.fill();
  ctx.restore();

  // White Body
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-38, -10, 76, 44, 22);
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Black Arm/Vest Belt
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-24, -10, 48, 20, 10);
  ctx.fill();

  // White Head
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(32, -18, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Black Round Panda Ears
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(18, -38, 10, 0, Math.PI * 2);
  ctx.fill();

  // Black Eye Patch
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.ellipse(34, -20, 8, 6, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // White Sparkle Eye
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(35, -21, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Little Black Nose
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(48, -14, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Pink Blush
  ctx.fillStyle = "rgba(244, 63, 94, 0.35)";
  ctx.beginPath();
  ctx.arc(28, -10, 6, 0, Math.PI * 2);
  ctx.fill();
}

// 🐥 K-Chick Runner
function drawMascotChick(ctx: CanvasRenderingContext2D, legSwing: number, wingFlap: number) {
  // Orange Legs
  ctx.save();
  ctx.translate(-12, 22);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.roundRect(-4, 0, 8, 20, 4);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(12, 22);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.roundRect(-4, 0, 8, 20, 4);
  ctx.fill();
  ctx.restore();

  // Round Yellow Body
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#EAB308";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Fluffy Feather Tuft on Head
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.arc(0, -32, 7, 0, Math.PI * 2);
  ctx.arc(8, -34, 6, 0, Math.PI * 2);
  ctx.fill();

  // Flapping Wing
  ctx.save();
  ctx.translate(-10, 0);
  ctx.rotate(wingFlap);
  ctx.fillStyle = "#EAB308";
  ctx.beginPath();
  ctx.ellipse(0, 0, 14, 9, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Big Sparkling Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(14, -8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(16, -10, 2, 0, Math.PI * 2);
  ctx.fill();

  // Orange Triangle Beak
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.moveTo(24, -10);
  ctx.lineTo(40, -4);
  ctx.lineTo(24, 2);
  ctx.closePath();
  ctx.fill();

  // Pink Blush
  ctx.fillStyle = "rgba(244, 63, 94, 0.4)";
  ctx.beginPath();
  ctx.arc(8, 2, 6, 0, Math.PI * 2);
  ctx.fill();
}

// 🐹 Chubby Hamster Runner
function drawMascotHamster(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Little Feet
  ctx.save();
  ctx.translate(-18, 22);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 22);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Golden Chubby Body
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.roundRect(-36, -12, 72, 44, 22);
  ctx.fill();

  // White Belly
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.roundRect(-20, 4, 40, 24, 12);
  ctx.fill();

  // Head with Huge Chubby Cheek
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(28, -14, 24, 0, Math.PI * 2);
  ctx.fill();

  // White Cheek Pouch
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.ellipse(36, -8, 14, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Round Pink Ear
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.arc(16, -34, 8, 0, Math.PI * 2);
  ctx.fill();

  // Black Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(32, -18, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(34, -20, 2, 0, Math.PI * 2);
  ctx.fill();

  // Tiny Pink Nose
  ctx.fillStyle = "#EC4899";
  ctx.beginPath();
  ctx.arc(46, -10, 3, 0, Math.PI * 2);
  ctx.fill();

  // Whiskers
  ctx.strokeStyle = "#78350F";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(38, -6);
  ctx.lineTo(54, -8);
  ctx.moveTo(38, -2);
  ctx.lineTo(54, 2);
  ctx.stroke();
}

// 🦖 Baby Dino Runner
function drawMascotDino(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Tail with spikes
  ctx.save();
  ctx.translate(-40, 6);
  ctx.rotate(tailWag);
  ctx.fillStyle = "#22C55E";
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.quadraticCurveTo(-25, 0, -35, -15);
  ctx.quadraticCurveTo(-25, 15, 0, 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Legs
  ctx.save();
  ctx.translate(-18, 22);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#15803D";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 26, 8);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 22);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#15803D";
  ctx.beginPath();
  ctx.roundRect(-8, 0, 16, 26, 8);
  ctx.fill();
  ctx.restore();

  // Body (Mint Green)
  ctx.fillStyle = "#22C55E";
  ctx.beginPath();
  ctx.roundRect(-35, -10, 70, 42, 20);
  ctx.fill();

  // Yellow Belly
  ctx.fillStyle = "#FEF08A";
  ctx.beginPath();
  ctx.roundRect(-15, 6, 32, 22, 10);
  ctx.fill();

  // Orange Back Spikes
  ctx.fillStyle = "#F97316";
  [-22, -8, 6].forEach((spX) => {
    ctx.beginPath();
    ctx.moveTo(spX - 6, -10);
    ctx.lineTo(spX, -22);
    ctx.lineTo(spX + 6, -10);
    ctx.closePath();
    ctx.fill();
  });

  // Dino Head & Snout
  ctx.fillStyle = "#22C55E";
  ctx.beginPath();
  ctx.arc(30, -18, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(30, -22, 24, 20, 8);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(28, -22, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(30, -22, 4, 0, Math.PI * 2);
  ctx.fill();

  // Smile & Tooth
  ctx.strokeStyle = "#15803D";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(42, -10, 8, 0, Math.PI * 0.7);
  ctx.stroke();

  // Little Front Arm
  ctx.fillStyle = "#16A34A";
  ctx.beginPath();
  ctx.roundRect(14, 4, 14, 8, 4);
  ctx.fill();
}

// 🐷 Lucky Pink Pig Runner
function drawMascotPig(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Curly Tail
  ctx.save();
  ctx.translate(-42, 4);
  ctx.rotate(tailWag);
  ctx.strokeStyle = "#F43F5E";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-8, 0, 8, 0, Math.PI * 1.6);
  ctx.stroke();
  ctx.restore();

  // Trotters / Legs
  ctx.save();
  ctx.translate(-20, 22);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#F43F5E";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 22, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 22);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#F43F5E";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 22, 6);
  ctx.fill();
  ctx.restore();

  // Pink Chubby Body
  ctx.fillStyle = "#FBCFE8";
  ctx.beginPath();
  ctx.roundRect(-38, -10, 76, 44, 22);
  ctx.fill();
  ctx.strokeStyle = "#F472B6";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Head
  ctx.fillStyle = "#FBCFE8";
  ctx.beginPath();
  ctx.arc(30, -16, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Floppy Pink Ear
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.moveTo(18, -38);
  ctx.lineTo(30, -36);
  ctx.lineTo(24, -20);
  ctx.closePath();
  ctx.fill();

  // Big Pig Snout
  ctx.fillStyle = "#F472B6";
  ctx.beginPath();
  ctx.ellipse(45, -12, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2 Nostrils
  ctx.fillStyle = "#9F1239";
  ctx.beginPath();
  ctx.arc(42, -12, 2.5, 0, Math.PI * 2);
  ctx.arc(48, -12, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Cute Black Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(30, -22, 4, 0, Math.PI * 2);
  ctx.fill();

  // Rosy Cheek
  ctx.fillStyle = "rgba(244, 63, 94, 0.4)";
  ctx.beginPath();
  ctx.arc(24, -8, 6, 0, Math.PI * 2);
  ctx.fill();
}

// 🦊 Fennec Fox Runner
function drawMascotFox(ctx: CanvasRenderingContext2D, legSwing: number, tailWag: number) {
  // Giant Bushy Tail with White Tip
  ctx.save();
  ctx.translate(-42, -10);
  ctx.rotate(tailWag);
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.ellipse(-14, -10, 22, 14, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // White Tip
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-26, -18, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Legs
  ctx.save();
  ctx.translate(-22, 24);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(18, 24);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 24, 6);
  ctx.fill();
  ctx.restore();

  // Orange Body
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.roundRect(-36, -10, 72, 42, 20);
  ctx.fill();

  // White Chest
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(-10, 6, 32, 20, 10);
  ctx.fill();

  // Head
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.arc(32, -16, 24, 0, Math.PI * 2);
  ctx.fill();

  // Giant Fennec Ear
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.moveTo(14, -48);
  ctx.lineTo(34, -42);
  ctx.lineTo(24, -20);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.moveTo(18, -44);
  ctx.lineTo(30, -40);
  ctx.lineTo(24, -22);
  ctx.closePath();
  ctx.fill();

  // White Snout
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(44, -12, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Black Nose
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(52, -14, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(34, -20, 4, 0, Math.PI * 2);
  ctx.fill();
}

// 🦆 Yellow Duck Runner
function drawMascotDuck(ctx: CanvasRenderingContext2D, legSwing: number, wingFlap: number) {
  // Orange Webbed Feet
  ctx.save();
  ctx.translate(-14, 24);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 24);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Yellow Body
  ctx.fillStyle = "#FDE047";
  ctx.beginPath();
  ctx.roundRect(-36, -8, 72, 40, 20);
  ctx.fill();
  ctx.strokeStyle = "#EAB308";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Flapping Wing
  ctx.save();
  ctx.translate(-8, 4);
  ctx.rotate(wingFlap);
  ctx.fillStyle = "#EAB308";
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 9, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Head
  ctx.fillStyle = "#FDE047";
  ctx.beginPath();
  ctx.arc(28, -16, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wide Flat Duck Bill
  ctx.fillStyle = "#F97316";
  ctx.beginPath();
  ctx.roundRect(38, -16, 22, 10, 5);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(28, -20, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(30, -21, 1.5, 0, Math.PI * 2);
  ctx.fill();
}

// 🐸 Kero Frog Runner
function drawMascotFrog(ctx: CanvasRenderingContext2D, legSwing: number) {
  // Frog Webbed Feet
  ctx.save();
  ctx.translate(-20, 24);
  ctx.rotate(-legSwing);
  ctx.fillStyle = "#059669";
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(20, 24);
  ctx.rotate(legSwing);
  ctx.fillStyle = "#059669";
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Round Green Body
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.roundRect(-36, -8, 72, 40, 20);
  ctx.fill();

  // Light Belly
  ctx.fillStyle = "#D1FAE5";
  ctx.beginPath();
  ctx.roundRect(-16, 4, 32, 22, 10);
  ctx.fill();

  // Head
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.arc(26, -14, 24, 0, Math.PI * 2);
  ctx.fill();

  // Big Frog Eyes on top
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.arc(18, -34, 10, 0, Math.PI * 2);
  ctx.arc(34, -34, 10, 0, Math.PI * 2);
  ctx.fill();

  // White Eye Balls
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(18, -34, 7, 0, Math.PI * 2);
  ctx.arc(34, -34, 7, 0, Math.PI * 2);
  ctx.fill();

  // Pupils
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(20, -34, 4, 0, Math.PI * 2);
  ctx.arc(36, -34, 4, 0, Math.PI * 2);
  ctx.fill();

  // Happy Wide Frog Smile
  ctx.strokeStyle = "#065F46";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(32, -8, 10, 0, Math.PI * 0.8);
  ctx.stroke();

  // Pink Cheeks
  ctx.fillStyle = "rgba(244, 63, 94, 0.4)";
  ctx.beginPath();
  ctx.arc(18, -6, 5, 0, Math.PI * 2);
  ctx.fill();
}

