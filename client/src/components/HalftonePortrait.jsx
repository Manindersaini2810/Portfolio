import { useEffect, useRef } from 'react';

export default function HalftonePortrait({ src, alt, grid = 72 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const baseRgb = [15, 30, 61];
    const accentRgb = [29, 78, 216];

    let weight = null;
    let raf = 0;
    let size = 0;
    let reveal = 0;
    let seen = false;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, on: false };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const off = document.createElement('canvas');
      off.width = grid;
      off.height = grid;
      const o = off.getContext('2d', { willReadFrequently: true });
      if (!o) return;
      o.imageSmoothingQuality = 'high';
      o.drawImage(img, 0, 0, grid, grid);
      const px = o.getImageData(0, 0, grid, grid).data;
      weight = new Float32Array(grid * grid);
      for (let i = 0; i < grid * grid; i += 1) {
        const lum = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
        const val = Math.min(1, Math.max(0, (0.9 - lum) / 0.82));
        weight[i] = Math.pow(val, 1.35);
      }
      kick();
    };
    img.src = src;

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const css = canvas.getBoundingClientRect().width;
      size = Math.max(1, Math.round(css * dpr));
      canvas.width = size;
      canvas.height = size;
      kick();
    };

    const draw = () => {
      raf = 0;
      if (!weight || !size) return;
      if (seen && reveal < 1) reveal = Math.min(1, reveal + (reduced ? 1 : 0.024));
      pointer.x += (pointer.tx - pointer.x) * 0.18;
      pointer.y += (pointer.ty - pointer.y) * 0.18;

      const cell = size / grid;
      const radius = size * 0.22;
      ctx.clearRect(0, 0, size, size);

      for (let gy = 0; gy < grid; gy += 1) {
        for (let gx = 0; gx < grid; gx += 1) {
          const d = weight[gy * grid + gx];
          if (d < 0.02) continue;
          const wave = Math.min(1, Math.max(0, reveal * 2.3 - ((gx + gy) / (grid * 2)) * 1.3));
          if (wave <= 0) continue;

          let x = (gx + 0.5) * cell;
          let y = (gy + 0.5) * cell;
          let mix = 0;
          if (pointer.on) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              const f = 1 - dist / radius;
              mix = f * f;
              const push = mix * cell * 1.4;
              x += (dx / (dist || 1)) * push;
              y += (dy / (dist || 1)) * push;
            }
          }
          const r = cell * 0.56 * Math.sqrt(d) * wave * (1 + mix * 0.3);
          ctx.fillStyle = `rgb(${Math.round(baseRgb[0] + (accentRgb[0] - baseRgb[0]) * mix)},${Math.round(
            baseRgb[1] + (accentRgb[1] - baseRgb[1]) * mix,
          )},${Math.round(baseRgb[2] + (accentRgb[2] - baseRgb[2]) * mix)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const settling =
        reveal < 1 || pointer.on || Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.5;
      if (seen && settling) raf = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const move = (e) => {
      const rect = canvas.getBoundingClientRect();
      const k = size / rect.width;
      pointer.tx = (e.clientX - rect.left) * k;
      pointer.ty = (e.clientY - rect.top) * k;
      if (!pointer.on) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.on = true;
      kick();
    };

    const leave = () => {
      pointer.on = false;
      kick();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen = true;
          kick();
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(canvas);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, [src, grid]);

  return <canvas ref={ref} role="img" aria-label={alt} className="block aspect-square w-full rounded-xl touch-pan-y" />;
}
