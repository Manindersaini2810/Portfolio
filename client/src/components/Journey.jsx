import { useEffect, useRef } from 'react';
import Reveal from './fx/Reveal.jsx';
import SectionHead from './fx/SectionHead.jsx';
import { journey } from '../data/fallbackData.js';

function ScrollRail() {
  const fill = useRef(null);

  useEffect(() => {
    const el = fill.current;
    const track = el?.parentElement?.parentElement;
    if (!el || !track) return undefined;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = track.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.62 - r.top) / r.height));
      el.style.transform = `scaleY(${p})`;
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
    };
  }, []);

  return (
    <span aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-px bg-blue-100 md:block">
      <span ref={fill} className="absolute inset-0 origin-top scale-y-0 bg-accent" />
    </span>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="pt-24 md:pt-32">
      <div className="shell">
        <SectionHead index="03" label="Journey" title="What I've been up to." />
        <div className="relative mt-12 md:mt-14">
          <ScrollRail />
          <ol className="border-t border-line md:pl-10">
            {journey.map((item) => (
              <Reveal
                as="li"
                key={item.role}
                className="group relative grid grid-cols-1 gap-x-6 gap-y-3 border-b border-line py-8 md:grid-cols-12 md:py-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-10 top-11 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-white transition-colors duration-300 group-hover:bg-accent md:block"
                />
                <p className="label text-mute md:col-span-3 md:pt-2">{item.period}</p>
                <div className="md:col-span-4">
                  <h3 className="display text-[1.6rem] leading-[1.08] text-ink transition-colors duration-300 group-hover:text-accent md:text-[1.95rem]">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-accent">{item.org}</p>
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-mute md:col-span-5 md:text-base">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
