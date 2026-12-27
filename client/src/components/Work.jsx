import { useMemo, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import ProjectDialog from './ProjectDialog.jsx';
import ProjectVisual from './ProjectVisual.jsx';
import Reveal from './fx/Reveal.jsx';
import SectionHead from './fx/SectionHead.jsx';
import { fallbackProjects, projectCategories, site } from '../data/fallbackData.js';

function inferCategory(project) {
  if (project.category) return project.category;
  const text = `${project.title} ${(project.tags || []).join(' ')}`.toLowerCase();
  if (text.includes('sentinel') || text.includes('honeypot') || text.includes('azure') || text.includes('siem')) {
    return 'security';
  }
  if (text.includes('pytorch') || text.includes('resnet') || text.includes('scikit') || text.includes('diabetes')) {
    return 'ml';
  }
  return 'full-stack';
}

function ProjectCard({ project, onOpen }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <Reveal as="article" className="h-full">
      <div
        onPointerMove={onMove}
        className="spot-card group relative flex h-full flex-col rounded-3xl border border-line bg-white p-5 shadow-[0_8px_30px_-24px_rgba(15,30,61,0.3)] hover:border-blue-300 hover:shadow-[0_18px_45px_-22px_rgba(29,78,216,0.28)]"
      >
        <ProjectVisual project={project} className="aspect-[16/10] w-full" />

        <div className="mt-5 flex flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-accent">{project.kind || project.category}</span>
            <span className="text-xs text-dim">{project.year || '2026'}</span>
          </div>

          <h4 className="display mt-2 text-2xl text-ink">
            <button
              type="button"
              onClick={onOpen}
              className="text-left transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
              aria-label={`Read more about ${project.title}`}
            >
              {project.title}
            </button>
          </h4>

          {project.subtitle ? (
            <p className="mt-1 text-sm font-medium text-ink/75">{project.subtitle}</p>
          ) : null}

          <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{project.description}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {(project.tags || []).slice(0, 5).map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-mute"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
            <div className="flex items-center gap-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  <ExternalLink size={12} />
                  Live
                </a>
              ) : null}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                <Github size={12} />
                Code
              </a>
            </div>
            <span className="text-xs font-medium text-accent">
              Details <span className="arrow">→</span>
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [dialogIndex, setDialogIndex] = useState(null);

  const projects = useMemo(
    () =>
      fallbackProjects
        .map((fp) => ({ ...fp, category: inferCategory(fp) }))
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
    [],
  );

  const counts = useMemo(() => {
    const map = { all: projects.length, 'full-stack': 0, ml: 0, security: 0 };
    projects.forEach((p) => {
      const cat = inferCategory(p);
      map[cat] = (map[cat] || 0) + 1;
    });
    return map;
  }, [projects]);

  const groupedSections = useMemo(() => {
    const sections = projectCategories.filter((c) => c.id !== 'all');
    return sections
      .filter((sec) => activeCategory === 'all' || sec.id === activeCategory)
      .map((sec) => ({
        ...sec,
        items: projects.filter((p) => p.category === sec.id),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [projects, activeCategory]);

  const openByProject = (project) => {
    const idx = projects.findIndex((p) => p.githubUrl === project.githubUrl && p.title === project.title);
    setDialogIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section id="work" className="pt-20 md:pt-28">
      <div className="shell">
        <SectionHead index="01" label="Projects" title="Things I've built.">
          Grouped by topic so it&rsquo;s easy to browse. You can see all my repos on{' '}
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="draw font-medium text-accent"
          >
            GitHub
          </a>
          .
        </SectionHead>

        {/* Clean blue/white filter tabs */}
        <Reveal className="mt-10 md:mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => {
                const selected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                      selected
                        ? 'border-accent bg-accent text-white shadow-sm shadow-blue-500/20'
                        : 'border-line bg-white text-ink/80 hover:border-blue-300 hover:text-accent'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`text-xs ${selected ? 'text-blue-100' : 'text-dim'}`}>
                      {counts[cat.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <a
              href={`${site.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="draw inline-flex items-center gap-1.5 text-sm font-medium text-mute hover:text-accent"
            >
              <Github size={14} />
              All GitHub repos ↗
            </a>
          </div>
        </Reveal>

        {/* Grouped category grids */}
        <div className="mt-12 space-y-16 md:mt-14 md:space-y-20">
          {groupedSections.map((section) => (
            <div key={section.id} id={`work-${section.id}`}>
              <Reveal className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="label text-accent">
                    {section.items.length} {section.items.length === 1 ? 'project' : 'projects'}
                  </p>
                  <h3 className="display mt-1.5 text-[clamp(1.7rem,3vw,2.5rem)] text-ink">
                    {section.heading}
                  </h3>
                </div>
                <p className="max-w-md text-sm text-mute">{section.description}</p>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-2">
                {section.items.map((project) => (
                  <ProjectCard
                    key={`${project.githubUrl}-${project.title}`}
                    project={project}
                    onOpen={() => openByProject(project)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectDialog
        projects={projects}
        index={dialogIndex}
        onClose={() => setDialogIndex(null)}
        onNavigate={setDialogIndex}
      />
    </section>
  );
}
