import { CanvasTexture, SRGBColorSpace, type Texture } from "three";

const INK = "#0c0e0c";
const LIME = "#d7ff35";
const IVORY = "#f3f1e9";

type Fonts = { display: string; serif: string; mono: string };

/** Reads the next/font family names exposed as CSS variables on <html>. */
export function readFonts(): Fonts {
  const s = getComputedStyle(document.documentElement);
  const pick = (v: string, fallback: string) => s.getPropertyValue(v).trim() || fallback;
  return {
    display: pick("--font-archivo", "Arial Narrow, sans-serif"),
    serif: pick("--font-instrument", "Georgia, serif"),
    mono: pick("--font-geist-mono", "monospace"),
  };
}

export async function loadFonts(f: Fonts) {
  if (!("fonts" in document)) return;
  await Promise.allSettled([
    document.fonts.load(`900 120px ${f.display}`),
    document.fonts.load(`italic 400 60px ${f.serif}`),
    document.fonts.load(`400 30px ${f.mono}`),
  ]);
}

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  return { c, ctx };
}

/** Fine fibrous noise so the matte board reads as bookcloth rather than flat black. */
function cloth(ctx: CanvasRenderingContext2D, w: number, h: number, base: string, amount = 14) {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

/** Draws text scaled horizontally so it exactly fills `width`. */
function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  width: number,
  font: string,
  stretch: CanvasFontStretch = "extra-condensed",
) {
  ctx.font = font;
  if ("fontStretch" in ctx) ctx.fontStretch = stretch;
  const m = ctx.measureText(text).width;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width / m, 1);
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function tracked(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number) {
  let cx = x;
  for (const ch of text) {
    ctx.fillText(ch, cx, y);
    cx += ctx.measureText(ch).width + spacing;
  }
}

function finish(c: HTMLCanvasElement, color = true): Texture {
  const t = new CanvasTexture(c);
  if (color) t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

const W = 1024;
const H = 1500;

/**
 * Front cover. Returns a colour map plus a roughness map in which the
 * foil-stamped lettering is glossier than the surrounding matte board.
 */
export function makeCover(f: Fonts) {
  const draw = (ctx: CanvasRenderingContext2D, mode: "color" | "rough") => {
    const fg = mode === "color" ? LIME : "#5a5a5a";
    const fg2 = mode === "color" ? IVORY : "#7a7a7a";
    if (mode === "color") cloth(ctx, W, H, INK);
    else {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, W, H);
    }
    ctx.textBaseline = "alphabetic";

    // Author
    ctx.fillStyle = fg2;
    ctx.font = `400 30px ${f.mono}`;
    tracked(ctx, "ALEX CARTER", 88, 140, 14);

    // Corner mark
    ctx.strokeStyle = fg;
    ctx.lineWidth = 3;
    ctx.strokeRect(W - 88 - 70, 96, 70, 70);
    ctx.fillStyle = fg;
    ctx.font = `900 34px ${f.display}`;
    ctx.textAlign = "center";
    ctx.fillText("AC", W - 88 - 35, 145);
    ctx.textAlign = "left";

    // Title
    ctx.fillStyle = fg;
    fitText(ctx, "BUILT", 80, 640, W - 160, `900 420px ${f.display}`);
    fitText(ctx, "DIFFERENT", 80, 905, W - 160, `900 300px ${f.display}`);

    // Rule
    ctx.fillRect(88, 980, W - 176, 4);

    // Subtitle
    ctx.fillStyle = fg2;
    ctx.font = `italic 400 58px ${f.serif}`;
    ctx.fillText("The Science of Building", 88, 1075);
    ctx.fillText("Your Strongest Self", 88, 1140);

    // Footer
    ctx.fillStyle = fg2;
    ctx.globalAlpha = mode === "color" ? 0.6 : 1;
    ctx.font = `400 24px ${f.mono}`;
    tracked(ctx, "A HUMAN PERFORMANCE BOOK", 88, H - 100, 8);
    ctx.globalAlpha = 1;
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(W - 100, H - 108, 10, 0, Math.PI * 2);
    ctx.fill();
  };

  const color = canvas(W, H);
  draw(color.ctx, "color");
  const rough = canvas(W, H);
  draw(rough.ctx, "rough");
  return { map: finish(color.c), roughnessMap: finish(rough.c, false) };
}

export function makeBack(f: Fonts) {
  const { c, ctx } = canvas(W, H);
  cloth(ctx, W, H, INK);
  // Mirror horizontally because the back face is viewed from behind.
  ctx.translate(W, 0);
  ctx.scale(-1, 1);

  ctx.fillStyle = LIME;
  ctx.font = `italic 400 64px ${f.serif}`;
  ctx.fillText("“The days you don't", 88, 220);
  ctx.fillText("feel like it are the", 88, 295);
  ctx.fillText("days that count.”", 88, 370);

  ctx.fillStyle = IVORY;
  ctx.globalAlpha = 0.75;
  ctx.font = `400 34px ${f.mono}`;
  const lines = [
    "A PRACTICAL GUIDE TO",
    "UNDERSTANDING YOUR BODY,",
    "DEVELOPING DISCIPLINE,",
    "BUILDING SUSTAINABLE HABITS",
    "AND CREATING A STRONGER",
    "APPROACH TO EVERYDAY LIFE.",
  ];
  lines.forEach((l, i) => ctx.fillText(l, 88, 520 + i * 56));
  ctx.globalAlpha = 1;

  // Decorative code block (not a real barcode)
  ctx.fillStyle = IVORY;
  ctx.fillRect(88, H - 300, 300, 170);
  ctx.fillStyle = INK;
  let x = 108;
  let seed = 7;
  while (x < 368) {
    seed = (seed * 9301 + 49297) % 233280;
    const w = 2 + (seed % 6);
    ctx.fillRect(x, H - 280, w, 110);
    x += w + 3 + (seed % 4);
  }
  ctx.fillStyle = LIME;
  ctx.font = `900 64px ${f.display}`;
  if ("fontStretch" in ctx) ctx.fontStretch = "extra-condensed";
  ctx.fillText("BUILT DIFFERENT", W - 520, H - 150);
  return finish(c);
}

/** Spine artwork, laid out along the canvas width (rotated on the mesh). */
export function makeSpine(f: Fonts) {
  const SW = 1500;
  const SH = 256;
  const { c, ctx } = canvas(SW, SH);
  cloth(ctx, SW, SH, INK);
  ctx.textBaseline = "middle";
  ctx.fillStyle = LIME;
  fitText(ctx, "BUILT DIFFERENT", 120, SH / 2 + 6, 760, `900 150px ${f.display}`);
  ctx.fillStyle = IVORY;
  ctx.font = `400 34px ${f.mono}`;
  tracked(ctx, "ALEX CARTER", 990, SH / 2, 10);
  ctx.strokeStyle = LIME;
  ctx.lineWidth = 3;
  ctx.strokeRect(SW - 150, SH / 2 - 32, 64, 64);
  return finish(c);
}

/** Fore-edge / head / tail page texture with fine stacked-paper lines. */
export function makePages(vertical: boolean) {
  const { c, ctx } = canvas(512, 512);
  ctx.fillStyle = "#ece8dc";
  ctx.fillRect(0, 0, 512, 512);
  for (let p = 0; p < 512; p += 2) {
    const v = 214 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgb(${v},${v - 4},${v - 14})`;
    if (vertical) ctx.fillRect(p, 0, 1, 512);
    else ctx.fillRect(0, p, 512, 1);
  }
  return finish(c);
}
