import { useEffect, useRef } from "react";
import "../styles/RisingLines.css";

/**
 * Rising lines of light from a glowing horizon at the bottom of the viewport.
 * Drawn on a fixed, pointer-events-none canvas that sits behind page content,
 * so it never covers, intercepts or shifts text.
 */

type Props = {
  /** [tail colour, line colour] */
  colors?: [string, string];
  density?: number;
  speed?: number;
  lineWidth?: number;
  lineLength?: number;
  horizonGlow?: number;
  depth?: number;
  particles?: number;
  maxDpr?: number;
};

type Line = {
  x: number; // 0..1 across the width
  z: number; // 0 near .. 1 far
  y: number; // px distance risen above the horizon
  v: number; // px per second
  len: number;
  w: number;
  a: number;
};

type Spark = {
  x: number;
  y: number;
  v: number;
  drift: number;
  phase: number;
  r: number;
  life: number;
};

const hexToRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16
  );
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};

const rgba = (c: readonly number[], a: number) =>
  `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;

// Bias positions toward the centre so the field reads like a glowing horizon.
const centred = () => {
  const u = (Math.random() + Math.random() + Math.random()) / 3;
  return Math.random() < 0.4 ? u : Math.random();
};

const RisingLines = ({
  colors = ["#8B5CF6", "#FF9FFC"],
  density = 1,
  speed = 0.9,
  lineWidth = 1,
  lineLength = 1,
  horizonGlow = 1,
  depth = 0.5,
  particles = 1,
  maxDpr = 2,
}: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tailColor, lineColor] = colors;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tail = hexToRgb(tailColor);
    const line = hexToRgb(lineColor);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let W = 0;
    let H = 0;
    let horizon = 0;
    let dpr = 1;
    const lines: Line[] = [];
    const sparks: Spark[] = [];
    // Pointer position in canvas px (-1 when away); used for the updraft.
    const pointer = { x: -1, y: -1, strength: 0 };
    let spawnAcc = 0;
    let sparkAcc = 0;
    let raf = 0;
    let last = performance.now();
    const start = last;
    let running = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      horizon = H - Math.max(6, H * 0.04);
    };

    // Target number of lines on screen scales with width.
    const targetLines = () =>
      Math.round(Math.max(28, (W / 1440) * 110) * density);

    const makeLine = (x = centred(), boost = 1): Line => {
      const z = Math.min(1, Math.pow(Math.random(), 1.5) * depth * 2);
      const near = 1 - z * 0.6;
      return {
        x,
        z,
        y: z * 10 * depth,
        v: (60 + Math.random() * 110) * speed * near * boost,
        len: (70 + Math.random() * 150) * lineLength * (1 - z * 0.4),
        w: (0.6 + Math.random() * 0.9) * lineWidth * near,
        a: (0.55 + Math.random() * 0.45) * near,
      };
    };

    const makeSpark = (x = centred()): Spark => ({
      x,
      y: 0,
      v: (25 + Math.random() * 55) * speed,
      drift: (Math.random() - 0.5) * 12,
      phase: Math.random() * Math.PI * 2,
      r: 0.5 + Math.random() * 1.1,
      life: 0,
    });

    // Fade everything out toward the top of the canvas.
    const heightFade = (y: number) => {
      const t = y / (horizon * 0.9);
      return t >= 1 ? 0 : 1 - t * t * t;
    };

    const drawHorizon = (open: number) => {
      const cx = W / 2;
      const half = (W / 2) * open;
      // Soft haze above the horizon.
      const haze = ctx.createRadialGradient(cx, horizon, 0, cx, horizon, W * 0.55);
      haze.addColorStop(0, rgba(tail, 0.32 * horizonGlow * open));
      haze.addColorStop(0.35, rgba(tail, 0.12 * horizonGlow * open));
      haze.addColorStop(1, rgba(tail, 0));
      ctx.save();
      ctx.translate(0, horizon);
      ctx.scale(1, 0.35);
      ctx.translate(0, -horizon);
      ctx.fillStyle = haze;
      ctx.fillRect(0, horizon - W * 0.6, W, W * 0.6);
      ctx.restore();

      // The bright horizon line, opening from the centre.
      const g = ctx.createLinearGradient(cx - half, 0, cx + half, 0);
      g.addColorStop(0, rgba(line, 0));
      g.addColorStop(0.25, rgba(line, 0.5 * horizonGlow));
      g.addColorStop(0.5, rgba([255, 255, 255], 0.95 * horizonGlow));
      g.addColorStop(0.75, rgba(line, 0.5 * horizonGlow));
      g.addColorStop(1, rgba(line, 0));
      ctx.fillStyle = g;
      ctx.shadowColor = rgba(line, 0.9);
      ctx.shadowBlur = 14;
      ctx.fillRect(cx - half, horizon - 0.75, half * 2, 1.5);
      ctx.shadowBlur = 0;

      // Glow below the line, bleeding to the bottom edge.
      const below = ctx.createLinearGradient(0, horizon, 0, H);
      below.addColorStop(0, rgba(tail, 0.35 * horizonGlow * open));
      below.addColorStop(1, rgba(tail, 0));
      ctx.fillStyle = below;
      ctx.fillRect(cx - half, horizon, half * 2, H - horizon);
    };

    const drawLine = (l: Line, intro: number) => {
      const fade = heightFade(l.y) * intro;
      if (fade <= 0) return;
      const x = l.x * W;
      const headY = horizon - l.y;
      const len = Math.min(l.len, l.y + 1);
      const tailY = headY + len;
      const g = ctx.createLinearGradient(0, headY, 0, tailY);
      g.addColorStop(0, rgba([255, 255, 255], l.a * fade));
      g.addColorStop(0.08, rgba(line, l.a * fade));
      g.addColorStop(0.55, rgba(tail, l.a * 0.6 * fade));
      g.addColorStop(1, rgba(tail, 0));
      ctx.strokeStyle = g;
      ctx.lineWidth = l.w;
      ctx.beginPath();
      ctx.moveTo(x, headY);
      ctx.lineTo(x, tailY);
      ctx.stroke();
      // Small glowing head.
      ctx.fillStyle = rgba(line, 0.35 * l.a * fade);
      ctx.beginPath();
      ctx.arc(x, headY, l.w * 2.2, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawSpark = (s: Spark, t: number) => {
      const fade = heightFade(s.y) * Math.min(1, s.life * 2);
      const flicker = 0.55 + 0.45 * Math.sin(t * 6 + s.phase);
      const a = fade * flicker * 0.8 * particles;
      if (a <= 0.01) return;
      ctx.fillStyle = rgba(s.y < 30 ? [255, 255, 255] : line, a);
      ctx.beginPath();
      ctx.arc(
        s.x * W + Math.sin(t + s.phase) * s.drift,
        horizon - s.y,
        s.r,
        0,
        Math.PI * 2
      );
      ctx.fill();
    };

    // Lines near the pointer rise faster (updraft).
    const lift = (xPx: number) => {
      if (pointer.strength <= 0.01) return 1;
      const d = Math.abs(xPx - pointer.x) / 90;
      return 1 + 1.6 * pointer.strength * Math.exp(-d * d);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = (now - start) / 1000;
      const intro = reduceMotion ? 1 : Math.min(1, t / 1.4);
      const open = 1 - Math.pow(1 - intro, 3);

      // Ease the updraft in and out.
      const inside = pointer.y >= 0 && pointer.y <= H;
      pointer.strength += ((inside ? 1 : 0) - pointer.strength) * Math.min(1, dt * 4);

      // Spawn lines to keep the field at its target density.
      const target = targetLines();
      spawnAcc += dt * target * 0.9 * speed;
      while (spawnAcc >= 1 && lines.length < target * 1.6) {
        spawnAcc -= 1;
        const x = centred();
        if (Math.abs(x - 0.5) <= open / 2) lines.push(makeLine(x));
      }
      // Denser column under the pointer.
      if (pointer.strength > 0.2 && Math.random() < dt * 14 * pointer.strength) {
        lines.push(
          makeLine(
            Math.min(1, Math.max(0, pointer.x / W + (Math.random() - 0.5) * 0.05)),
            1.4
          )
        );
      }
      if (particles > 0) {
        sparkAcc += dt * target * 0.8;
        while (sparkAcc >= 1) {
          sparkAcc -= 1;
          const x = centred();
          if (Math.abs(x - 0.5) <= open / 2) sparks.push(makeSpark(x));
        }
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      drawHorizon(open);

      for (let i = lines.length - 1; i >= 0; i--) {
        const l = lines[i];
        l.y += l.v * dt * lift(l.x * W);
        if (l.y - l.len > horizon) lines.splice(i, 1);
        else drawLine(l, open);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        s.y += s.v * dt * lift(s.x * W);
        if (s.y > horizon) sparks.splice(i, 1);
        else drawSpark(s, t);
      }
      ctx.globalCompositeOperation = "source-over";

      if (running && !reduceMotion) raf = requestAnimationFrame(frame);
    };

    // Pre-fill a settled field for the reduced-motion still frame.
    const prefill = () => {
      const n = targetLines();
      for (let i = 0; i < n; i++) {
        const l = makeLine();
        l.y = Math.random() * horizon * 0.8;
        lines.push(l);
      }
    };

    // Click near the bottom launches a volley of lines.
    const launch = (xPx: number) => {
      for (let i = 0; i < 14; i++) {
        const x = xPx / W + (Math.random() - 0.5) * 0.08;
        lines.push(makeLine(Math.min(1, Math.max(0, x)), 1.6));
      }
    };

    const toLocal = (e: PointerEvent | MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      pointer.x = p.x;
      pointer.y = p.y;
    };
    const onLeave = () => {
      pointer.y = -1;
    };
    const onClick = (e: MouseEvent) => {
      const p = toLocal(e);
      if (p.y >= 0 && p.y <= H) launch(p.x);
    };
    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", onVisibility);

    if (reduceMotion) {
      prefill();
      frame(performance.now());
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [tailColor, lineColor, density, speed, lineWidth, lineLength, horizonGlow, depth, particles, maxDpr]);

  return (
    <div className="rising-lines" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default RisingLines;
