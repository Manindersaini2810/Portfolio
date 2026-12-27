import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import Reveal from './fx/Reveal.jsx';
import SectionHead from './fx/SectionHead.jsx';
import { fallbackCertificates } from '../data/fallbackData.js';
import { lockScroll } from '../lib/bus.js';

function Lightbox({ items, index, onClose }) {
  const ref = useRef(null);
  const cert = index === null ? null : items[index];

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

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={cert ? `${cert.title} certificate` : 'Certificate'}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {cert ? (
        <div className="flex h-full flex-col">
          <div className="shell flex items-center justify-between gap-4 py-5 text-white">
            <p className="text-sm font-medium text-blue-100">{cert.issuer}</p>
            <div className="flex items-center gap-2">
              {cert.originalUrl ? (
                <a
                  href={cert.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white sm:inline-flex"
                >
                  Open PDF <ExternalLink size={12} />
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

          <div className="relative flex flex-1 items-center justify-center p-4 md:p-10">
            <img
              src={cert.image}
              alt={`${cert.title} — ${cert.issuer}`}
              className="max-h-[72vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
          </div>

          <div className="shell flex flex-wrap items-end justify-between gap-4 py-6 text-white">
            <div>
              <p className="display text-[clamp(1.3rem,2.4vw,2rem)]">{cert.title}</p>
              {cert.achievement ? <p className="mt-1 text-sm text-blue-200">{cert.achievement}</p> : null}
            </div>
            <p className="text-xs text-blue-200/80">Press Esc to close</p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

export default function Certifications() {
  const certificates = fallbackCertificates;

  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const current = certificates[Math.min(active, certificates.length - 1)];

  return (
    <section id="certifications" className="pt-24 md:pt-32">
      <div className="shell">
        <SectionHead index="05" label="Certificates" title="Courses & credentials.">
          Click to view the certificate up close or open the original PDF.
        </SectionHead>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:mt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="deck-dots relative overflow-hidden rounded-3xl bg-accent p-6 text-white shadow-lg shadow-blue-600/20 md:p-8">
              <p className="label text-blue-100">Verified certificate</p>
              <button
                type="button"
                onClick={() => setOpen(active)}
                className="mt-5 block w-full overflow-hidden rounded-2xl bg-white p-2.5 shadow-xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[1.4/1] overflow-hidden rounded-xl bg-white">
                  <img
                    src={current.image}
                    alt={`${current.title} preview`}
                    className="h-full w-full object-contain"
                  />
                </div>
              </button>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="border-t border-line">
              {certificates.map((cert, i) => (
                <li key={`${cert.title}-${i}`} className="border-b border-line">
                  <div
                    onPointerEnter={() => setActive(i)}
                    className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.05em] text-accent">
                        {cert.issuer}
                      </p>
                      <h3 className="display mt-2 text-[clamp(1.4rem,2.4vw,2rem)] text-ink">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-mute">{cert.achievement}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setOpen(i)}
                        className="rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
                      >
                        View
                      </button>
                      {cert.originalUrl ? (
                        <a
                          href={cert.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          PDF <ExternalLink size={12} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-2xl border border-dashed border-blue-200 bg-surface p-6">
              <p className="text-sm font-medium text-ink">More coming soon</p>
              <p className="mt-1 text-sm text-mute">
                I&rsquo;m currently working on more Azure, security, and machine learning coursework — I&rsquo;ll add certificates here as I finish them.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Lightbox items={certificates} index={open} onClose={close} />
    </section>
  );
}
