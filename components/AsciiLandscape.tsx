"use client";

import { useEffect, useRef } from "react";

/**
 * A monochrome landscape drawn in ASCII at the foot of the site: a low sun, drifting clouds,
 * two mountain ranges and a grass field. Moving the pointer over it acts like a lens: the
 * glyphs under the cursor ripple, scramble and fill in, then settle back as it moves on.
 * Drawn on a canvas, animated only while it is on screen, and still under reduced motion.
 */
const DOTS = ".·:";
const SCRAMBLE = "01/\\<>{}[]|*+=~^";
const CELL_W = 6.2;
const CELL_H = 10;

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function smooth(t: number) {
  return t * t * (3 - 2 * t);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = smooth(x - xi), yf = smooth(y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
}
function fbm(x: number, y: number) {
  let v = 0, amp = 0.5, f = 1;
  for (let i = 0; i < 4; i++) {
    v += amp * noise(x * f, y * f);
    f *= 2;
    amp *= 0.5;
  }
  return v;
}

// Far range as a few overlapping peaks, so the skyline reads as mountains at any width.
const PEAKS: [number, number, number][] = [
  [0.06, 0.5, 0.15], [0.22, 0.78, 0.17], [0.38, 0.55, 0.13], [0.55, 0.92, 0.2], [0.72, 0.62, 0.15], [0.9, 0.82, 0.17],
];
function farTop(u: number, rows: number) {
  let h = 0;
  for (const [pu, ph, pw] of PEAKS) h = Math.max(h, ph * (1 - Math.abs(u - pu) / pw));
  h += (noise(u * 40, 3) - 0.5) * 0.06;
  return rows * (0.62 - 0.46 * h);
}
function nearTop(u: number, rows: number) {
  return rows * (0.7 - 0.07 * Math.sin(u * 7.5 + 0.8) - 0.05 * Math.sin(u * 2.3 + 2) - 0.03 * fbm(u * 6, 2));
}
function fieldTop(u: number, rows: number) {
  return rows * (0.84 - 0.025 * Math.sin(u * 4.2 + 1.4));
}
function edge(slope: number) {
  return slope < -0.45 ? "/" : slope > 0.45 ? "\\" : "_";
}

/** The glyph at cell (x, y), where y may be fractional while the lens ripples it. */
function glyph(x: number, y: number, cols: number, rows: number, t: number) {
  const u = x / cols;
  const step = 1 / cols;
  const fieldY = fieldTop(u, rows);
  if (y >= fieldY) {
    const depth = (y - fieldY) / (rows - fieldY);
    // Grass leans with a slow wind that rolls across the field.
    const sway = Math.sin(t * 1.6 - u * 14 + y * 0.6);
    const r = hash(x, Math.floor(y));
    if (y - fieldY < 1) return sway > 0.3 ? "/" : sway < -0.3 ? "\\" : "_";
    if (depth < 0.45) return r < 0.4 ? (sway > 0 ? "'" : ",") : r < 0.6 ? "." : " ";
    return r < 0.22 ? (sway > 0 ? "/" : "\\") : r < 0.42 ? "v" : r < 0.62 ? "," : r < 0.75 ? "'" : " ";
  }
  const nearY = nearTop(u, rows);
  if (y >= nearY) {
    const slope = nearTop(u + step, rows) - nearTop(u - step, rows);
    if (y - nearY < 1) return edge(slope);
    const shade = slope > 0;
    const r = hash(x, Math.floor(y) + 7);
    if (shade) return (x + Math.floor(y)) % 2 ? "=" : r < 0.5 ? "+" : "-";
    return r < 0.4 ? ":" : r < 0.6 ? "." : "-";
  }
  const farY = farTop(u, rows);
  if (y >= farY) {
    const left = farTop(u - step, rows), right = farTop(u + step, rows);
    const slope = right - left;
    if (y - farY < 1) return farY <= left && farY <= right ? "^" : edge(slope);
    // A bare cap under each ridge, then hatching on the side away from the light.
    if (y - farY < 1.6) return " ";
    if (slope > 0) return (x + Math.floor(y)) % 3 === 0 ? "\\" : ";";
    return hash(x, Math.floor(y) + 3) < 0.35 ? "." : " ";
  }
  // Sky: a low sun, a pair of birds and thin drifting clouds.
  const sx = cols * 0.8, sy = rows * 0.2;
  const d = Math.hypot((x - sx) / 1.65, y - sy);
  const sunR = Math.max(2.2, rows * 0.1);
  if (d < sunR - 0.6) return ":";
  if (d < sunR + 0.4) return "o";
  for (const [bx, by] of [[0.62, 0.16], [0.66, 0.24]]) {
    const px = Math.round(cols * bx + Math.sin(t * 0.4 + bx * 9) * 2), py = Math.round(rows * by + Math.sin(t * 1.1 + bx * 5) * 0.6);
    if (Math.floor(y) === py && (x === px || x === px + 1)) return x === px ? "v" : " ";
  }
  const c = fbm(u * 4 - t * 0.015, y / rows * 6);
  const band = Math.max(0, 1 - Math.abs(y / rows - 0.2) / 0.18);
  const k = (c - 0.6) * 4 * band;
  if (k > 0.55) return "~";
  if (k > 0.3) return "-";
  if (k > 0.12) return ".";
  return " ";
}

export default function AsciiLandscape({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0, rows = 0, raf = 0, visible = false, last = 0;
    const pointer = { x: -999, y: -999, power: 0 };
    let ink = "#161616";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL_W);
      rows = Math.ceil(height / CELL_H);
      ink = getComputedStyle(canvas).color || ink;
      draw(performance.now() / 1000);
    };

    function draw(t: number) {
      const { width, height } = canvas!.getBoundingClientRect();
      ctx!.clearRect(0, 0, width, height);
      ctx!.font = `500 ${CELL_H}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx!.textBaseline = "top";
      ctx!.fillStyle = ink;
      const radius = 9;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const dx = (x - pointer.x) / 1.6, dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const lens = pointer.power * Math.max(0, 1 - dist / radius);
          // Inside the lens the scene ripples outward from the cursor.
          const wave = lens * Math.sin(dist * 1.3 - t * 7) * 0.9;
          let ch = glyph(x, y + wave, cols, rows, reduce ? 0 : t);
          if (lens > 0.2 && hash(x + Math.floor(t * 14), y) < lens * 0.6) {
            ch = SCRAMBLE[Math.floor(hash(x, y + Math.floor(t * 18)) * SCRAMBLE.length)];
          } else if (lens > 0.45 && ch === " ") {
            ch = DOTS[Math.floor(hash(x, y) * DOTS.length)];
          }
          if (ch !== " ") ctx!.fillText(ch, x * CELL_W, y * CELL_H);
        }
      }
    }

    let inside = false;
    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (now - last > 40) {
        last = now;
        // The lens eases out where the pointer left rather than snapping away.
        if (!inside && pointer.power > 0) pointer.power = Math.max(0, pointer.power - 0.07);
        draw(now / 1000);
      }
      if (!reduce || pointer.power > 0) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      inside = true;
      pointer.x = (e.clientX - r.left) / CELL_W;
      pointer.y = (e.clientY - r.top) / CELL_H;
      pointer.power = 1;
      kick();
    };
    const onLeave = () => {
      inside = false;
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`ascii-landscape ${className}`} aria-hidden="true" />;
}
