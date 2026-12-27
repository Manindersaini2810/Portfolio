import { useCallback, useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual.jsx';
import { compose, lockScroll } from '../lib/bus.js';

export default function ProjectDialog({ projects, index, onClose, onNavigate }) {
  const ref = useRef(null);
  const closing = useRef(false);
  const project = index === null ? null : projects[index];

  const requestClose = useCallback(
    (after) => {
      const d = ref.current;
      if (!d || closing.current) return;
      closing.current = true;
      d.dataset.closing = 'true';
      window.setTimeout(() => {
        delete d.dataset.closing;
        closing.current = false;
        d.close();
        onClose();
        if (after) window.setTimeout(after, 60);
      }, 240);
    },
    [onClose],
  );

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) {
      d.showModal();
      d.scrollTop = 0;
      d.querySelector('[data-autofocus]')?.focus({ preventScroll: true });
      lockScroll(true);
    }
  }, [index]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return undefined;
    const onCancel = (e) => {
      e.preventDefault();
      requestClose();
    };
    const onClosed = () => lockScroll(false);
    d.addEventListener('cancel', onCancel);
    d.addEventListener('close', onClosed);
    return () => {
      d.removeEventListener('cancel', onCancel);
      d.removeEventListener('close', onClosed);
    };
  }, [requestClose]);

  useEffect(() => {
    if (index === null || !projects.length) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onNavigate((index + 1) % projects.length);
      if (e.key === 'ArrowLeft') onNavigate((index + projects.length - 1) % projects.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, projects.length, onNavigate]);

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [index]);

  const prev = index === null ? 0 : (index + projects.length - 1) % projects.length;
  const next = index === null ? 0 : (index + 1) % projects.length;

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === ref.current) requestClose();
      }}
    >
      {project && index !== null ? (
        <div key={`${project.title}-${index}`} className="min-h-full">
          <div className="sticky top-0 z-10 border-b border-line bg-white/90 backdrop-blur-md">
            <div className="shell flex items-center justify-between gap-4 py-4">
              <p className="label whitespace-nowrap text-mute">
                Project <span className="text-ink">{index + 1}</span> of {projects.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(prev)}
                  className="hidden rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:inline-flex"
                >
                  ← {projects[prev].title}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(next)}
                  className="whitespace-nowrap rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="hidden sm:inline">{projects[next].title}</span>
                  <span className="sm:hidden">Next</span> →
                </button>
                <button
                  type="button"
                  data-autofocus
                  onClick={() => requestClose()}
                  aria-label="Close project details"
                  className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-accent"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="shell grid grid-cols-1 gap-x-10 gap-y-10 py-10 md:py-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="sheet-in lg:sticky lg:top-28">
                <ProjectVisual project={project} className="aspect-[4/3] w-full shadow-sm" />
                <div className="mt-4 flex items-center justify-between px-1 text-xs text-mute">
                  <span>{project.kind || project.category}</span>
                  <span>{project.year || '2026'}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="sheet-in flex flex-wrap items-center gap-2.5 text-xs font-medium text-mute">
                <span className="rounded-full bg-accent-soft px-3 py-1 text-accent">
                  {project.kind || project.category}
                </span>
                <span>{project.year || '2026'}</span>
                {project.note ? (
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-ink">{project.note}</span>
                ) : null}
              </p>

              <h2
                id="case-study-title"
                className="sheet-in display mt-4 text-[clamp(2.3rem,5.5vw,4.5rem)] text-ink"
              >
                {project.title}
              </h2>

              {project.subtitle ? (
                <p className="sheet-in mt-2 text-lg text-mute">{project.subtitle}</p>
              ) : null}

              <p className="sheet-in mt-7 text-base leading-relaxed text-ink/85 md:text-lg">
                {project.description}
              </p>

              {project.highlights?.length ? (
                <>
                  <h3 className="sheet-in label mt-10 text-mute">What I built</h3>
                  <ul className="mt-4 space-y-3 border-t border-line pt-5">
                    {project.highlights.map((h) => (
                      <li key={h} className="sheet-in flex gap-3 text-sm leading-relaxed text-ink/85 md:text-base">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <h3 className="sheet-in label mt-10 text-mute">Tools used</h3>
              <ul className="sheet-in mt-4 flex flex-wrap gap-2">
                {(project.tags || []).map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-blue-100 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="sheet-in mt-10 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-fill inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white hover:text-white"
                    style={{ '--fill': 'var(--ink)' }}
                  >
                    <ExternalLink size={15} />
                    <span>Open live site</span>
                  </a>
                ) : null}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fill inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white hover:text-white"
                  style={{ '--fill': 'var(--accent)' }}
                >
                  <Github size={15} />
                  <span>View code on GitHub</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    requestClose(() =>
                      compose({
                        topic:
                          project.category === 'security'
                            ? 'Cloud / Security'
                            : project.category === 'ml'
                              ? 'Just saying hi'
                              : 'Project Work',
                        message: `Hey Maninder, I checked out ${project.title} and wanted to ask about it.\n\n`,
                      }),
                    )
                  }
                  className="btn-fill inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium text-ink hover:border-ink hover:text-white"
                  style={{ '--fill': 'var(--ink)' }}
                >
                  Ask me about this →
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
