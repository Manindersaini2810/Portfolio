import { useEffect, useRef, useState } from 'react';
import { Crown, ExternalLink, Feather, Instagram, Trophy, X } from 'lucide-react';
import HalftonePortrait from './HalftonePortrait.jsx';
import CountUp from './fx/CountUp.jsx';
import Reveal from './fx/Reveal.jsx';
import SectionHead from './fx/SectionHead.jsx';
import { hobbies, poems, recognition, site, skills } from '../data/fallbackData.js';
import { lockScroll } from '../lib/bus.js';

const HOBBY_ICONS = {
  cricket: Trophy,
  chess: Crown,
  poetry: Feather,
};

function PoemLightbox({ items, index, onClose, onNavigate }) {
  const ref = useRef(null);
  const poem = index === null ? null : items[index];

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
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onNavigate((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((index + items.length - 1) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length, onNavigate]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={poem ? `${poem.title} poem` : 'Poem'}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {poem && index !== null ? (
        <div className="flex h-full flex-col">
          <div className="shell flex items-center justify-between gap-4 py-5 text-white">
            <p className="text-sm font-medium text-blue-100">
              {poem.title} · {index + 1} / {items.length}
            </p>
            <div className="flex items-center gap-2">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white sm:inline-flex"
              >
                <Instagram size={13} />
                {site.instagramHandle}
              </a>
              <button
                type="button"
                data-autofocus
                onClick={() => ref.current?.close()}
                aria-label="Close poem"
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#0f2964] transition-colors hover:bg-blue-200"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center p-4 md:p-8">
            <img
              src={poem.image}
              alt={`${poem.title} Punjabi poem by ${poem.sign}`}
              className="max-h-[72vh] max-w-full rounded-xl bg-white object-contain p-2 shadow-2xl"
            />
          </div>

          <div className="shell flex flex-wrap items-center justify-between gap-4 py-5 text-white">
            <p className="text-sm text-blue-200">— {poem.sign}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate((index + items.length - 1) % items.length)}
                className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium text-white hover:border-white"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % items.length)}
                className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium text-white hover:border-white"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

export default function About() {
  const [openPoem, setOpenPoem] = useState(null);

  return (
    <section id="about" className="pt-24 md:pt-32">
      <div className="shell">
        <SectionHead index="04" label="About" title="A little about me." />

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <figure className="max-w-sm rounded-3xl border border-line bg-surface p-3.5 shadow-sm lg:sticky lg:top-28 lg:max-w-none">
              <HalftonePortrait src={site.portrait} alt={`Portrait of ${site.name}`} />
              <figcaption className="flex items-center justify-between px-1 pt-3 text-xs font-medium text-mute">
                <span className="text-ink">{site.name}</span>
                <span>{site.location}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="display text-[clamp(1.6rem,2.9vw,2.45rem)] !leading-[1.14] text-ink">
                I&rsquo;m a third-year B.Tech IT student at NIT Jalandhar who enjoys figuring things out by building them.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute md:text-lg">
                Most days I switch between full-stack apps like <span className="font-medium text-ink">RevoraAI</span> and <span className="font-medium text-ink">DineSync</span>, security labs like my <span className="font-medium text-ink">Azure Sentinel</span> honeypot, and ML work like <span className="font-medium text-ink">VeriPix</span>. I also enjoy solving DSA problems to stay sharp.
              </p>
            </Reveal>

            <dl className="mt-10 border-t border-line">
              {skills.map((s, i) => (
                <Reveal
                  key={s.group}
                  delay={i * 45}
                  className="group grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.05em] text-accent sm:pt-0.5">
                    {s.group}
                  </dt>
                  <dd className="text-sm text-ink/90 sm:col-span-3 md:text-base">{s.items}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-3">
          {recognition.map((r, i) => (
            <Reveal
              as="li"
              key={r.where}
              delay={i * 75}
              className="group rounded-3xl border border-line bg-surface p-7 transition-all duration-300 hover:border-accent hover:bg-accent hover:shadow-lg hover:shadow-blue-600/20 md:p-8"
            >
              <CountUp
                value={r.big}
                className="display block text-[clamp(2.6rem,4.4vw,3.9rem)] text-accent transition-colors group-hover:text-white"
              />
              <p className="mt-5 text-xs font-medium uppercase tracking-[0.05em] text-mute transition-colors group-hover:text-blue-100">
                {r.of}
              </p>
              <p className="mt-1 text-base font-medium text-ink transition-colors group-hover:text-white">
                {r.where}
              </p>
            </Reveal>
          ))}
        </ul>

        {/* Outside of coding / Hobbies */}
        <div className="mt-16 md:mt-20">
          <Reveal className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="label text-accent">Outside of coding</p>
              <h3 className="display mt-1.5 text-[clamp(1.7rem,3vw,2.3rem)] text-ink">
                Hobbies &amp; interests.
              </h3>
            </div>
            <p className="max-w-md text-sm text-mute">
              What I enjoy doing when I close the laptop.
            </p>
          </Reveal>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {hobbies.map((hobby, i) => {
              const Icon = HOBBY_ICONS[hobby.key] || Trophy;
              return (
                <Reveal
                  as="li"
                  key={hobby.key}
                  delay={i * 70}
                  className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_8px_28px_-22px_rgba(15,30,61,0.28)] transition-all duration-300 hover:border-blue-300 hover:shadow-[0_14px_34px_-20px_rgba(29,78,216,0.22)] md:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent-soft text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-medium text-accent">
                      {hobby.badge}
                    </span>
                  </div>
                  <h4 className="display mt-5 text-2xl text-ink">{hobby.title}</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-mute">{hobby.body}</p>
                  {hobby.href ? (
                    <a
                      href={hobby.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
                    >
                      <Instagram size={14} aria-hidden="true" />
                      <span>Follow on Instagram</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  ) : null}
                </Reveal>
              );
            })}
          </ul>
        </div>

        {/* Punjabi Poetry Showcase (3 poem images only) */}
        <div id="poetry" className="mt-12 md:mt-16">
          <Reveal className="mb-6 flex flex-col justify-between gap-4 rounded-3xl border border-blue-100 bg-surface p-6 sm:flex-row sm:items-center md:px-8">
            <div className="flex items-center gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent text-white shadow-sm shadow-blue-600/20">
                <Feather size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="label text-accent">Punjabi Poetry</p>
                <h4 className="display mt-0.5 text-2xl text-ink">A few lines I wrote.</h4>
              </div>
            </div>

            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fill inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-600/20 hover:text-white"
              style={{ '--fill': 'var(--ink)' }}
            >
              <Instagram size={15} aria-hidden="true" />
              <span>{site.instagramHandle}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {poems.slice(0, 3).map((poem, i) => (
              <Reveal
                as="article"
                key={poem.id}
                delay={i * 75}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white p-4 shadow-[0_8px_28px_-22px_rgba(15,30,61,0.28)] transition-all duration-300 hover:border-blue-300 hover:shadow-[0_14px_34px_-20px_rgba(29,78,216,0.22)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenPoem(i)}
                  className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-surface"
                  aria-label={`View poem: ${poem.title}`}
                >
                  <img
                    src={poem.image}
                    alt={`${poem.title} Punjabi poem by ${poem.sign}`}
                    loading="lazy"
                    className="h-full w-full object-contain p-1.5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-4 flex items-center justify-between gap-2 px-1">
                  <div>
                    <h5 className="font-display text-base font-semibold text-ink">{poem.title}</h5>
                    <p className="text-xs text-mute">— {poem.sign}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenPoem(i)}
                    className="rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                  >
                    Read
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <PoemLightbox
        items={poems.slice(0, 3)}
        index={openPoem}
        onClose={() => setOpenPoem(null)}
        onNavigate={setOpenPoem}
      />
    </section>
  );
}
