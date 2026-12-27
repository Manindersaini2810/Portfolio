import HalftonePortrait from './HalftonePortrait.jsx';
import CountUp from './fx/CountUp.jsx';
import Reveal from './fx/Reveal.jsx';
import SectionHead from './fx/SectionHead.jsx';
import { recognition, site, skills } from '../data/fallbackData.js';

export default function About() {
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
      </div>
    </section>
  );
}
