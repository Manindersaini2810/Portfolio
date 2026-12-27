import { Code2, Cpu, Database, ShieldCheck } from 'lucide-react';

const OUTER_NODES = [
  { label: 'Full-Stack', icon: Code2, layerIndex: 0, pos: 'left-1/2 -top-5 -translate-x-1/2' },
  { label: 'Cloud Security', icon: ShieldCheck, layerIndex: 3, pos: 'left-1/2 -bottom-5 -translate-x-1/2' },
];

const INNER_NODES = [
  { label: 'ML & AI', icon: Cpu, layerIndex: 4, pos: '-left-5 top-1/2 -translate-y-1/2' },
  { label: 'Databases', icon: Database, layerIndex: 2, pos: '-right-5 top-1/2 -translate-y-1/2' },
];

export default function HeroOrbit({ activeLayer, onSelectLayer }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-6">
      {/* Soft ambient blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-blue-200/50 blur-3xl"
      />

      <div className="orbit-stage">
        {/* Outer static halo ring */}
        <div aria-hidden="true" className="orbit-ring orbit-ring-solid h-[96%] w-[96%]" />

        {/* Outer rotating dashed ring with clickable nodes */}
        <div className="orbit-ring orbit-spin-slow h-[82%] w-[82%]">
          {OUTER_NODES.map(({ label, icon: Icon, layerIndex, pos }) => {
            const active = activeLayer === layerIndex;
            return (
              <div key={label} className={`absolute ${pos}`}>
                <div className="orbit-counter-slow">
                  <button
                    type="button"
                    onClick={() => onSelectLayer(layerIndex)}
                    className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium shadow-md transition-colors ${
                      active
                        ? 'border-accent bg-accent text-white shadow-blue-500/25'
                        : 'border-blue-100 bg-white text-ink hover:border-accent hover:text-accent'
                    }`}
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inner reverse-rotating ring */}
        <div className="orbit-ring orbit-spin-rev h-[56%] w-[56%] border-blue-200">
          {INNER_NODES.map(({ label, icon: Icon, layerIndex, pos }) => {
            const active = activeLayer === layerIndex;
            return (
              <div key={label} className={`absolute ${pos}`}>
                <div className="orbit-counter-rev">
                  <button
                    type="button"
                    onClick={() => onSelectLayer(layerIndex)}
                    className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-md transition-colors ${
                      active
                        ? 'border-accent bg-accent text-white shadow-blue-500/25'
                        : 'border-blue-100 bg-white text-ink hover:border-accent hover:text-accent'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{label}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center animated core */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="float-y flex h-32 w-32 flex-col items-center justify-center rounded-3xl border border-blue-200 bg-white p-4 shadow-[0_24px_60px_-20px_rgba(29,78,216,0.28)] sm:h-36 sm:w-36">
            <div className="mb-2 flex h-9 items-end gap-1.5" aria-hidden="true">
              {[0, 0.25, 0.5, 0.15, 0.4].map((delay, i) => (
                <span
                  key={i}
                  className="signal-bar block h-8 w-1.5 origin-bottom rounded-full bg-accent"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
              Building
            </p>
            <p className="mt-0.5 text-[11px] text-mute">Web · Cloud · ML</p>
          </div>
        </div>

        {/* Subtle floating corner chips */}
        <div className="float-y-delay absolute right-2 top-6 rounded-full border border-blue-100 bg-white/95 px-3 py-1.5 font-mono text-[10px] font-medium text-accent shadow-sm">
          400+ LeetCode
        </div>
        <div className="float-y absolute bottom-8 left-0 rounded-full border border-blue-100 bg-white/95 px-3 py-1.5 font-mono text-[10px] font-medium text-ink shadow-sm">
          NIT Jalandhar
        </div>
      </div>
    </div>
  );
}
