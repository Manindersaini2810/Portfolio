import { useState } from 'react';
import { Code2, Cpu, Layers, ShieldCheck } from 'lucide-react';

const CATEGORY_META = {
  'full-stack': { icon: Layers, code: 'Full-Stack' },
  ml: { icon: Cpu, code: 'ML & AI' },
  security: { icon: ShieldCheck, code: 'Security' },
};

export default function ProjectVisual({ project, className = '' }) {
  const [imgError, setImgError] = useState(false);
  const meta = CATEGORY_META[project.category] || { icon: Code2, code: 'Project' };
  const Icon = meta.icon;

  if (project.image && !imgError) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-line bg-paper-2 ${className}`}>
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
        <span className="label absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-medium text-accent shadow-sm">
          {meta.code}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#f2f7ff] via-white to-[#e3eeff] p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-300/25 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(29,78,216,0.18) 1px, transparent 1.2px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative flex items-center justify-between">
        <span className="label rounded-full border border-blue-200 bg-white px-2.5 py-1 text-[10px] font-medium text-accent">
          {meta.code}
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white shadow-sm shadow-blue-500/25">
          <Icon size={16} aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-auto pt-4">
        <p className="text-[11px] font-medium text-mute">{project.year || '2026'}</p>
        <p className="display mt-0.5 truncate text-2xl text-ink">{project.title}</p>
      </div>
    </div>
  );
}
