import { useEffect, useState } from 'react';
import HeroOrbit from './HeroOrbit.jsx';
import CountUp from './fx/CountUp.jsx';
import Magnetic from './fx/Magnetic.jsx';
import { heroStats, site, stackLayers } from '../data/fallbackData.js';

const delayStyle = (ms) => ({ '--d': `${ms}ms` });

export default function Hero() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      if (!paused && !document.hidden) {
        setActiveLayer((i) => (i + 1) % stackLayers.length);
      }
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused]);

  const layer = stackLayers[activeLayer];

  return (
    <section id="top" className="relative overflow-hidden pb-6 pt-28 md:pt-36">
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          {/* Left column: natural intro */}
          <div className="relative z-10 lg:col-span-7">
            <p
              className="fade inline-flex items-center gap-2.5 rounded-full border border-blue-200 bg-accent-soft px-4 py-1.5 text-xs font-medium text-accent"
              style={delayStyle(80)}
            >
              <span className="pulse" />
              <span>{site.status}</span>
            </p>

            <h1 className="display mt-6 text-[clamp(2.9rem,7.8vw,6.8rem)] text-ink">
              <span className="line">
                <span style={delayStyle(140)}>Hi, I&rsquo;m Maninder.</span>
              </span>
              <span className="line">
                <span style={delayStyle(240)}>
                  I build <span className="text-accent">apps, labs</span>
                </span>
              </span>
              <span className="line">
                <span style={delayStyle(340)}>&amp; ML projects.</span>
              </span>
            </h1>

            <p className="fade mt-6 max-w-xl text-base leading-relaxed text-mute md:text-lg" style={delayStyle(520)}>
              I&rsquo;m a third-year B.Tech IT student at NIT Jalandhar. I enjoy building full-stack web apps, trying out cloud security labs on Azure, and learning machine learning by making real projects.
            </p>

            <div className="fade mt-8 flex flex-wrap items-center gap-3" style={delayStyle(640)}>
              <Magnetic>
                <a
                  href="#work"
                  className="btn-fill inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:text-white"
                  style={{ '--fill': 'var(--ink)' }}
                >
                  <span>See my projects</span>
                  <span className="arrow down">↓</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={site.resume}
                  download
                  className="btn-fill inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-6 py-3.5 text-sm font-medium text-ink hover:border-ink hover:text-white"
                  style={{ '--fill': 'var(--ink)' }}
                >
                  <span>Download resume</span>
                  <span className="arrow down">↓</span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right column: animated orbit visual + layer readout */}
          <div
            className="fade relative lg:col-span-5"
            style={delayStyle(420)}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
          >
            <HeroOrbit activeLayer={activeLayer} onSelectLayer={setActiveLayer} />

            <div className="mt-4 flex items-end justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4">
              <div aria-live="polite" className="min-w-0">
                <p className="label text-accent">
                  {String(activeLayer + 1).padStart(2, '0')} / {String(stackLayers.length).padStart(2, '0')} · What I work with
                </p>
                <p key={layer.name} className="swap display mt-1 text-2xl text-ink">
                  {layer.name}
                </p>
                <p key={layer.tools} className="swap mt-1 truncate text-xs text-mute">
                  {layer.tools}
                </p>
              </div>
              <div className="flex shrink-0 items-end gap-1.5" role="group" aria-label="Skill areas">
                {stackLayers.map((l, i) => (
                  <button
                    key={l.name}
                    type="button"
                    aria-label={`Show ${l.name}`}
                    aria-pressed={i === activeLayer}
                    onClick={() => setActiveLayer(i)}
                    className="flex h-8 w-2.5 items-end justify-center"
                  >
                    <span
                      className={`block w-1.5 rounded-full transition-all duration-300 ${
                        i === activeLayer ? 'h-7 bg-accent' : 'h-3 bg-blue-200 hover:h-5 hover:bg-blue-400'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column stat strip */}
        <dl className="fade mt-14 grid grid-cols-2 gap-4 md:mt-16 lg:grid-cols-4" style={delayStyle(760)}>
          {heroStats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-line bg-surface px-5 py-6 transition-colors hover:border-line-strong hover:bg-white"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <CountUp value={s.value} className="display block text-[clamp(2rem,4vw,3.4rem)] text-accent" />
                <span className="mt-2 block text-xs font-medium text-mute">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
