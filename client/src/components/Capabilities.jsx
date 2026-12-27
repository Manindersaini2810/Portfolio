import Reveal from './fx/Reveal.jsx';
import SectionHead from './fx/SectionHead.jsx';
import Magnetic from './fx/Magnetic.jsx';
import { compose } from '../lib/bus.js';
import { capabilities, workflowSteps } from '../data/fallbackData.js';

export default function Capabilities() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="capabilities"
      className="mt-24 py-20 md:mt-32 md:py-28"
      style={{ background: 'var(--blue-band)', color: 'var(--blue-band-ink)' }}
    >
      <div className="shell">
        <SectionHead index="02" label="Skills" title="What I like working on." invert>
          Most of my projects fall into these three areas. Click any card if you want to chat or collaborate.
        </SectionHead>

        <ul className="mt-12 grid grid-cols-1 gap-5 md:mt-16 lg:grid-cols-3">
          {capabilities.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 75} className="h-full">
              <button
                type="button"
                onPointerMove={onMove}
                onClick={() =>
                  compose({
                    topic:
                      i === 1 ? 'Cloud / Security' : i === 2 ? 'Just saying hi' : 'Project Work',
                    message: `Hey Maninder, I wanted to talk about ${item.title}.\n\n`,
                  })
                }
                style={{ '--spot-color': 'rgba(147,197,253,0.16)' }}
                className="spot-card group flex h-full w-full flex-col rounded-3xl border border-white/15 bg-white/[0.06] p-7 text-left transition-colors hover:border-blue-300/60 md:p-8"
              >
                <p className="label flex items-center justify-between text-blue-200">
                  <span>0{i + 1}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25 transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#0f2964]">
                    ↗
                  </span>
                </p>
                <h3 className="display mt-8 text-[1.85rem] text-white md:text-[2.1rem]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100/85 md:text-base">
                  {item.body}
                </p>
                <p className="mt-auto pt-8 text-xs font-medium text-blue-200">
                  Examples: <span className="text-white">{item.proof}</span>
                </p>
              </button>
            </Reveal>
          ))}
        </ul>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-blue-200">How I usually work</p>
          </Reveal>
          <ol className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {workflowSteps.map((w, i) => (
              <Reveal as="li" key={w.step} delay={i * 65} className="relative border-t border-white/25 pt-5">
                <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-blue-300" />
                <p className="label text-blue-200">0{i + 1}</p>
                <p className="display mt-2.5 text-2xl text-white">{w.step}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-blue-100/85">{w.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-16 flex flex-col gap-6 border-t border-white/20 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="display max-w-2xl text-[clamp(1.7rem,3.6vw,2.9rem)] text-white">
            Looking for an intern or someone to build with?
          </p>
          <Magnetic className="self-start sm:self-auto">
            <button
              type="button"
              onClick={() => compose({ topic: 'Internship / Job' })}
              className="btn-fill inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0f2964] hover:text-white"
              style={{ '--fill': '#2563eb' }}
            >
              Get in touch <span className="arrow">↗</span>
            </button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
