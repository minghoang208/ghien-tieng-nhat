import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const app = express();
app.disable("x-powered-by");
const PORT = 3000;

// Baseline response headers (clickjacking framing headers are enforced in public/_headers for Cloudflare Pages)
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
  );
  next();
});

// In-memory LRU-style cache for Japanese TTS MP3 buffers (instant repeat playback)
const ttsCache = new Map<string, Buffer>();
const MAX_TTS_CACHE_ITEMS = 300;
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F-\u009F<>]/g;

app.get("/api/tts", async (req, res) => {
  const rawText =
    typeof req.query.q === "string"
      ? req.query.q.replace(CONTROL_CHARS_RE, "").trim()
      : "";
  if (!rawText || rawText.length > 200) {
    res.status(400).json({ error: "Invalid text parameter" });
    return;
  }

  const cached = ttsCache.get(rawText);
  if (cached) {
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(cached);
    return;
  }

  try {
    const upstreamUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=ja&client=gtx&q=${encodeURIComponent(
      rawText
    )}`;
    const upstream = await fetch(upstreamUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!upstream.ok) {
      res.status(502).json({ error: "Upstream TTS unavailable" });
      return;
    }

    const arrayBuf = await upstream.arrayBuffer();
    const audioBuf = Buffer.from(arrayBuf);
    if (audioBuf.length < 100) {
      res.status(502).json({ error: "Empty TTS audio response" });
      return;
    }

    if (ttsCache.size >= MAX_TTS_CACHE_ITEMS) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(rawText, audioBuf);

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(audioBuf);
  } catch {
    res.status(502).json({ error: "Failed to fetch TTS audio" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(
      `Ghiền tiếng Nhật dev server running on http://0.0.0.0:${PORT}`
    );
  });
}

startServer();
