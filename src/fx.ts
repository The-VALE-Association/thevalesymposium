/**
 * Cinematic effects: snowfall canvas + line-drawn mountain panorama.
 */

interface Flake {
  x: number;
  y: number;
  r: number;
  s: number;
  p: number;
  a: number;
  once?: boolean;
}

export interface Snow {
  burst(n: number): void;
  stop(): void;
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export function startSnow(canvas: HTMLCanvasElement): Snow {
  const ctx = canvas.getContext("2d")!;
  let w = 0;
  let h = 0;
  let flakes: Flake[] = [];
  let extra: Flake[] = [];
  let raf = 0;
  let t = 0;

  const make = (top = false): Flake => ({
    x: rnd(0, w),
    y: top ? rnd(-40, -6) : rnd(0, h),
    r: rnd(0.6, 2.3),
    s: rnd(0.32, 1.05),
    p: rnd(0, Math.PI * 2),
    a: rnd(0.2, 0.8),
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(190, Math.round((w * h) / 11000));
    flakes = Array.from({ length: n }, () => make());
  }

  function frame() {
    t += 0.008;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#EAF2F1";
    const step = (f: Flake) => {
      f.y += f.s;
      f.x += Math.sin(t * 2 + f.p) * 0.35 + 0.1;
      if (f.x > w + 8) f.x = -8;
      if (f.y > h + 6 && !f.once) {
        f.y = rnd(-30, -6);
        f.x = rnd(0, w);
      }
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 7);
      ctx.fill();
    };
    flakes.forEach(step);
    extra.forEach(step);
    if (extra.length) extra = extra.filter((f) => f.y <= h + 6);
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }

  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(frame);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(frame);

  return {
    burst(n: number) {
      for (let i = 0; i < n; i++) {
        const f = make(true);
        f.s = rnd(1.2, 2.6);
        f.a = rnd(0.4, 0.95);
        f.once = true;
        extra.push(f);
      }
    },
    stop() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}

/** Animate the hero panorama: each stroke draws itself in. */
export function drawPeaks() {
  const strokes = document.querySelectorAll<SVGGeometryElement>(".pk");
  strokes.forEach((el, i) => {
    if (typeof el.getTotalLength !== "function") return;
    let len = 0;
    try {
      len = el.getTotalLength();
    } catch {
      return;
    }
    if (!len) return;
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    el.style.transition = `stroke-dashoffset 2.3s ${0.2 + i * 0.16}s cubic-bezier(0.2, 0.7, 0.2, 1)`;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        el.style.strokeDashoffset = "0";
      })
    );
  });
}
