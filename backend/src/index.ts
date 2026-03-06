import cors from "cors";
import express from "express";
import { FRUITS, FRUITS_BY_MONTH, MONTHS, normalizeMonth } from "./fruits";
import type { FruitId } from "./fruits";

const app = express();

app.use(express.json());
// CORS: allow requests from localhost/127.0.0.1 on any port (Vite uses 5173, 5174, …)
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      try {
        const u = new URL(origin);
        const ok =
          (u.hostname === "localhost" || u.hostname === "127.0.0.1") &&
          (u.protocol === "http:" || u.protocol === "https:");
        return cb(null, ok ? origin : false);
      } catch {
        return cb(null, false);
      }
    }
  })
);

app.get("/images/:fruitId.svg", (req, res) => {
  const fruitId = req.params.fruitId as FruitId;
  const fruit = FRUITS[fruitId];
  if (!fruit) {
    res.status(404).send("Fruit not found");
    return;
  }

  const label = fruit.name;
  const seed = fruitId
    .split("")
    .reduce((acc, c) => (acc + c.charCodeAt(0)) % 360, 0);
  const hue = seed;
  const bg = `hsl(${hue} 70% 92%)`;
  const fg = `hsl(${hue} 70% 28%)`;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}" />
      <stop offset="100%" stop-color="white" />
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="512" height="512" rx="96" fill="url(#g)" />
  <circle cx="256" cy="220" r="120" fill="${fg}" opacity="0.12" />
  <text x="50%" y="68%" text-anchor="middle" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial" font-size="44" font-weight="700" fill="${fg}">
    ${label}
  </text>
  <text x="50%" y="76%" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace" font-size="20" fill="${fg}" opacity="0.8">
    ${fruitId}.svg
  </text>
</svg>`;

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.send(svg);
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/fruits", (req, res) => {
  const rawMonth = typeof req.query.month === "string" ? req.query.month : "";
  const month = normalizeMonth(rawMonth) ?? MONTHS[new Date().getMonth()];

  const baseUrl = `${req.protocol}://${req.get("host")}`;
  const fruits = FRUITS_BY_MONTH[month].map((id) => {
    const fruit = FRUITS[id];
    return {
      id: fruit.id,
      name: fruit.name,
      imageUrl: `${baseUrl}/images/${fruit.id}.svg`
    };
  });

  res.json({
    month,
    availableMonths: MONTHS,
    fruits
  });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});

