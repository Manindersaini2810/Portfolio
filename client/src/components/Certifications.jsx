import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import CountUp from './fx/CountUp.jsx';
import Reveal from './fx/Reveal.jsx';
import SectionHead from './fx/SectionHead.jsx';
import { certGroups, fallbackCertificates } from '../data/fallbackData.js';
import { lockScroll } from '../lib/bus.js';

const pad = (n) => String(n).padStart(2, '0');
const ADVANCE_MS = 3800;

/* ───────────────────────── Lightbox ───────────────────────── */

function Lightbox({ items, index, onClose, onNavigate }) {
  const ref = useRef(null);
  const touchX = useRef(null);
  const cert = index === null ? null : items[index];
  const count = items.length;
  const isPdf = cert?.originalUrl?.toLowerCase().endsWith('.pdf');

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) {
      d.showModal();
      d.querySelector('[data-autofocus]')?.focus({ preventScroll: true });
      lockScroll(true);
    }
    if (index === null && d.open) d.close();
  }, [index]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return undefined;
    const onClosed = () => {
      lockScroll(false);
      onClose();
    };
    d.addEventListener('close', onClosed);
    return () => d.removeEventListener('close', onClosed);
  }, [onClose]);

  useEffect(() => {
    if (index === null || count < 2) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onNavigate((index + 1) % count);
      if (e.key === 'ArrowLeft') onNavigate((index + count - 1) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, count, onNavigate]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={cert ? `${cert.title} certificate` : 'Certificate'}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {cert && index !== null ? (
        <div className="flex h-full flex-col">
          <div className="shell flex items-center justify-between gap-4 py-5 text-white">
            <p className="label text-blue-200">
              <span className="text-white">{pad(index + 1)}</span> / {pad(count)}
            </p>
            <div className="flex items-center gap-2">
              {cert.originalUrl ? (
                <a
                  href={cert.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label hidden items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 transition-colors hover:border-white sm:inline-flex"
                >
                  {isPdf ? 'Open PDF' : 'Open original'} <ExternalLink size={12} />
                </a>
              ) : null}
              <button
                type="button"
                data-autofocus
                onClick={() => ref.current?.close()}
                aria-label="Close certificate"
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#0f2964] transition-colors hover:bg-blue-200"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center p-4 md:px-20"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null || count < 2) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 50) {
                onNavigate(dx < 0 ? (index + 1) % count : (index + count - 1) % count);
              }
            }}
          >
            <img
              key={cert.image}
              src={cert.image}
              alt={`${cert.title} — ${cert.issuer}`}
              className="swap max-h-[70vh] max-w-full rounded-xl bg-white object-contain p-1 shadow-2xl"
            />
            {count > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate((index + count - 1) % count)}
                  aria-label="Previous certificate"
                  className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0f2964] md:left-8"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((index + 1) % count)}
                  aria-label="Next certificate"
                  className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0f2964] md:right-8"
                >
                  →
                </button>
              </>
            ) : null}
          </div>

          <div key={cert.title} className="swap shell flex flex-wrap items-end justify-between gap-4 py-6 text-white">
            <div>
              <p className="label text-blue-200">
                {cert.issuer}
                {cert.date ? ` · ${cert.date}` : ''}
              </p>
              <p className="display mt-2 text-[clamp(1.5rem,2.8vw,2.3rem)]">{cert.title}</p>
            </div>
            <p className="label hidden text-blue-200/70 md:block">← → to browse · Esc to close</p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

/* ───────────────────────── 3D Card Deck ───────────────────────── */

function cardStyle(d, n) {
  if (d === n - 1 && n > 2) {
    return {
      transform: 'translate3d(-62%, -4%, 220px) rotateX(-24deg) rotateZ(-9deg) scale(1.02)',
      opacity: 0,
      zIndex: n + 1,
    };
  }
  const depth = Math.min(d, 4);
  return {
    transform: `translate3d(calc(-50% + ${depth * 2.6}%), calc(-46% - ${depth * 15}%), ${-depth * 70}px) rotateZ(${depth * 2.4}deg) scale(${1 - depth * 0.055})`,
    opacity: d > 3 ? 0 : 1 - depth * 0.14,
    filter: `brightness(${1 - depth * 0.12})`,
    zIndex: n - d,
  };
}

function CardFace({ cert, front }) {
  return (
    <span className="relative block rounded-[1.1rem] bg-white p-2 shadow-[0_38px_68px_-28px_rgba(10,25,65,0.65)] md:p-2.5">
      <span className="relative block aspect-[1.4/1] overflow-hidden rounded-[0.7rem] bg-white">
        <img
          src={cert.image}
          alt={`${cert.title} card`}
          className="h-full w-full object-contain"
        />
      </span>
      {front ? <span aria-hidden="true" className="deck-glare" /> : null}
    </span>
  );
}

function Deck({ items, active, paused, onActive, onOpen, onCycleEnd }) {
  const stage = useRef(null);
  const tilt = useRef(null);
  const touchX = useRef(null);
  const n = items.length;
  const current = items[active] || items[0];
  const prev = () => onActive((active + n - 1) % n);
  const next = () => onActive((active + 1) % n);

  if (!current) return null;

  return (
    <div>
      <div
        ref={stage}
        className="deck deck-dots relative aspect-[4/4.6] overflow-hidden rounded-[2rem] bg-accent text-white shadow-xl shadow-blue-700/20 sm:aspect-[5/4.8] lg:aspect-[4/4.7]"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || !stage.current || !tilt.current) return;
          const r = stage.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          tilt.current.style.transform = `rotateX(${(0.5 - py) * 12}deg) rotateY(${(px - 0.5) * 16}deg)`;
          tilt.current.style.setProperty('--gx', `${px * 100}%`);
          tilt.current.style.setProperty('--gy', `${py * 100}%`);
          stage.current.dataset.live = 'true';
        }}
        onPointerLeave={() => {
          if (tilt.current) tilt.current.style.transform = '';
          if (stage.current) delete stage.current.dataset.live;
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null || n < 2) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) {
            if (dx < 0) next();
            else prev();
          }
        }}
      >
        {/* Giant background index */}
        <span
          key={`n-${active}`}
          aria-hidden="true"
          className="swap display pointer-events-none absolute -bottom-[0.12em] right-5 text-[clamp(8rem,20vw,15rem)] leading-none text-white/[0.11]"
        >
          {pad(active + 1)}
        </span>

        <div className="label absolute inset-x-6 top-6 flex items-center justify-between text-blue-100 md:inset-x-8 md:top-8">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white" /> Certificate
          </span>
          <span>
            <span className="text-white">{pad(active + 1)}</span> / {pad(n)}
          </span>
        </div>

        <div ref={tilt} className="deck-tilt absolute inset-0">
          {items.map((c, i) => {
            const d = (i - active + n) % n;
            return (
              <button
                key={`${c.title}-${i}`}
                type="button"
                tabIndex={d === 0 ? 0 : -1}
                aria-hidden={d !== 0}
                aria-label={d === 0 ? `Open ${c.title}` : `Select ${c.title}`}
                onClick={() => (d === 0 ? onOpen(i) : onActive(i))}
                className="deck-card"
                style={cardStyle(d, n)}
              >
                <CardFace cert={c} front={d === 0} />
              </button>
            );
          })}
        </div>

        <div className="absolute inset-x-6 bottom-6 flex items-center gap-3 md:inset-x-8 md:bottom-8">
          <button
            type="button"
            onClick={prev}
            disabled={n < 2}
            aria-label="Previous certificate"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-accent disabled:opacity-40"
          >
            ←
          </button>
          <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/25">
            {n > 1 ? (
              <span
                key={`bar-${active}-${n}`}
                className="deck-bar absolute inset-0 origin-left bg-white"
                style={{
                  animationDuration: `${ADVANCE_MS}ms`,
                  animationPlayState: paused ? 'paused' : 'running',
                }}
                onAnimationEnd={onCycleEnd}
              />
            ) : (
              <span className="absolute inset-0 bg-white" />
            )}
          </span>
          <button
            type="button"
            onClick={next}
            disabled={n < 2}
            aria-label="Next certificate"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-accent disabled:opacity-40"
          >
            →
          </button>
        </div>
      </div>

      <div key={current.title} className="swap mt-6 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="label text-mute">
            {current.issuer}
            {current.date ? ` · ${current.date}` : ''}
          </p>
          <p className="display mt-2 text-[clamp(1.45rem,2.4vw,2.1rem)] !leading-[1.06] text-ink">
            {current.title}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpen(active)}
          className="btn-fill inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 py-2.5 text-xs font-medium text-ink hover:border-ink hover:text-white"
          style={{ '--fill': 'var(--ink)' }}
        >
          View <span className="arrow">↗</span>
        </button>
      </div>
    </div>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export default function Certifications() {
  const [group, setGroup] = useState('All');
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(null);
  const sectionRef = useRef(null);
  const close = useCallback(() => setOpen(null), []);

  const shown = useMemo(
    () => fallbackCertificates.filter((c) => group === 'All' || c.group === group),
    [group],
  );
  const issuers = useMemo(() => new Set(fallbackCertificates.map((c) => c.issuer)).size, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const safeActive = Math.min(active, Math.max(0, shown.length - 1));

  const pickGroup = (g) => {
    setGroup(g);
    setActive(0);
  };

  return (
    <section ref={sectionRef} id="certifications" className="pt-24 md:pt-32">
      <div className="shell">
        <SectionHead index="05" label="Certificates" title="Proof I keep learning.">
          Hover any certificate to pull it to the front of the deck. Click to view it full-screen.
        </SectionHead>

        {/* 3-stat bar (Piyush-Prajapati style) */}
        <Reveal className="mt-10 grid grid-cols-3 border-y border-line md:mt-14">
          {[
            { v: pad(fallbackCertificates.length), l: 'Certificates', numeric: true },
            { v: pad(issuers), l: 'Issuers', numeric: true },
            { v: '2025–26', l: 'And counting', numeric: false },
          ].map((s, i) => (
            <div key={s.l} className={`py-5 md:py-7 ${i ? 'border-l border-line pl-4 md:pl-8' : ''}`}>
              {s.numeric ? (
                <CountUp value={s.v} className="display block text-[clamp(1.85rem,4vw,3.3rem)] text-ink" />
              ) : (
                <span className="display block text-[clamp(1.85rem,4vw,3.3rem)] text-ink">{s.v}</span>
              )}
              <span className="label mt-1.5 block text-mute">{s.l}</span>
            </div>
          ))}
        </Reveal>

        <div
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:mt-14 lg:grid-cols-12"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHover(true);
          }}
          onPointerLeave={() => setHover(false)}
        >
          {/* Sticky 3D Card Deck */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Deck
                items={shown}
                active={safeActive}
                paused={hover || !visible || open !== null || shown.length < 2}
                onActive={setActive}
                onOpen={setOpen}
                onCycleEnd={() => setActive((a) => (a + 1) % shown.length)}
              />
            </div>
          </Reveal>

          {/* Filter tabs + indexed list */}
          <div className="lg:col-span-7">
            <Reveal>
              <div role="tablist" aria-label="Filter certificates" className="flex flex-wrap gap-2">
                {certGroups.map((g) => {
                  const count =
                    g === 'All'
                      ? fallbackCertificates.length
                      : fallbackCertificates.filter((c) => c.group === g).length;
                  const on = g === group;
                  return (
                    <button
                      key={g}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => pickGroup(g)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.05em] transition-colors ${
                        on
                          ? 'border-accent bg-accent text-white shadow-sm shadow-blue-600/20'
                          : 'border-line bg-white text-ink hover:border-blue-300 hover:text-accent'
                      }`}
                    >
                      <span>{g}</span>
                      <span className={on ? 'text-blue-100' : 'text-dim'}>{pad(count)}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <ol className="mt-8 border-t border-line">
              {shown.map((c, i) => {
                const on = i === safeActive;
                return (
                  <li
                    key={`${group}-${c.title}`}
                    className="pop-in border-b border-line"
                    style={{ '--i': i }}
                  >
                    <button
                      type="button"
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setOpen(i)}
                      aria-label={`View certificate: ${c.title}, ${c.issuer}`}
                      className="relative flex w-full items-start gap-4 py-6 pl-4 text-left md:gap-6 md:py-7 md:pl-5"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-0 w-[3px] rounded-full bg-accent transition-all duration-500 ease-[var(--ease-out-expo)] ${
                          on ? 'h-full' : 'h-0'
                        }`}
                      />
                      <span className={`label w-7 shrink-0 pt-2 transition-colors ${on ? 'text-accent' : 'text-mute'}`}>
                        {pad(i + 1)}
                      </span>
                      <span
                        className={`min-w-0 flex-1 transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                          on ? 'translate-x-1.5' : ''
                        }`}
                      >
                        <span
                          className={`display block text-[clamp(1.4rem,2.2vw,1.95rem)] !leading-[1.08] transition-colors duration-300 ${
                            on ? 'text-accent' : 'text-ink'
                          }`}
                        >
                          {c.title}
                        </span>
                        <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-mute">
                          <span className="font-medium text-ink">{c.issuer}</span>
                          <span>{c.group}</span>
                          {c.achievement ? <span>· {c.achievement}</span> : null}
                        </span>
                      </span>
                      <span className="flex shrink-0 flex-col items-end gap-2.5 pt-1.5">
                        <span className="label text-mute">{c.date || '—'}</span>
                        <span
                          className={`grid h-9 w-9 place-items-center rounded-full border text-sm transition-all duration-300 ${
                            on
                              ? 'rotate-45 border-accent bg-accent text-white'
                              : 'border-line text-ink'
                          }`}
                        >
                          ↗
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      <Lightbox items={shown} index={open} onClose={close} onNavigate={setOpen} />
    </section>
  );
}
