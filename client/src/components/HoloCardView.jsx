import { useEffect, useRef, useState } from 'react';
import { HoloCardEngine } from '../lib/holo-card/engine.js';
import { useTheme } from '../context/ThemeContext.jsx';

const DEFAULT_TEXT = {
  eyebrow: 'NIT Jalandhar · IT',
  title: 'Maninder',
  subtitle: 'Full-Stack · Cloud Security · ML',
  number: '400+ DSA',
};

function StaticPassCard({ text, className = '' }) {
  return (
    <div
      className={`static-holo-card relative flex aspect-[5/7] w-full max-w-[330px] select-none flex-col justify-between overflow-hidden rounded-[20px] p-6 text-[#FAF7F5] ${className}`}
      role="img"
      aria-label={`${text.title} — ${text.subtitle}`}
    >
      <div className="pointer-events-none absolute inset-2.5 rounded-[13px] border border-white/15" />
      <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[10px] uppercase tracking-[0.14em]">
        <span className="font-semibold text-accent">{text.eyebrow}</span>
        <span className="font-mono text-white/60">2026</span>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <svg viewBox="0 0 120 120" className="h-36 w-36 opacity-95" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="currentColor" className="text-accent" strokeWidth="1.2" fill="none" />
          <circle cx="60" cy="60" r="34" stroke="white" strokeOpacity="0.35" strokeWidth="0.9" fill="none" />
          <rect x="34" y="34" width="52" height="52" stroke="currentColor" className="text-accent" strokeWidth="1.1" fill="none" />
          <rect
            x="34"
            y="34"
            width="52"
            height="52"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1"
            fill="none"
            transform="rotate(45 60 60)"
          />
          <polygon points="60,52 66,60 60,68 54,60" className="fill-accent" />
        </svg>
      </div>

      <div className="space-y-2 border-t border-white/15 pt-4">
        <div className="font-display text-4xl font-bold leading-none tracking-tight">{text.title}</div>
        <div className="text-xs text-white/75">{text.subtitle}</div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2">
          <span className="font-mono text-xs font-semibold text-accent">{text.number}</span>
          <span className="text-[9px] uppercase tracking-[0.12em] text-white/55">Build · Secure · Ship</span>
        </div>
      </div>
    </div>
  );
}

export default function HoloCardView({ text = DEFAULT_TEXT, className = '' }) {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        engineRef.current?.setPaused(!entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || fallback) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const glowColor = theme === 'dark' ? '#c6f432' : '#cf4500';

    try {
      const engine = new HoloCardEngine({
        canvas,
        template: 'fullart',
        art: 'sigil',
        foil: 'guilloche',
        glowColor,
        glowIntensity: theme === 'dark' ? 0.95 : 1.05,
        text,
        reducedMotion,
      });
      engineRef.current = engine;

      const ro = new ResizeObserver(() => {
        if (canvas.clientWidth && canvas.clientHeight) {
          engine.resize(canvas.clientWidth, canvas.clientHeight);
        }
      });
      ro.observe(canvas);

      return () => {
        ro.disconnect();
        engine.dispose();
        engineRef.current = null;
      };
    } catch {
      setFallback(true);
      return undefined;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, fallback, theme]);

  return (
    <div ref={containerRef} className={`relative flex h-full w-full items-center justify-center ${className}`}>
      {fallback ? (
        <StaticPassCard text={text} />
      ) : (
        <canvas
          ref={canvasRef}
          className="block h-full w-full touch-none"
          aria-label="Interactive holographic developer pass card — move cursor to tilt, drag to flip"
          role="img"
        />
      )}
    </div>
  );
}
