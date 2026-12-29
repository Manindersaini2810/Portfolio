import { useEffect, useState } from 'react';

const EDGE_SLICES = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

export default function Preloader() {
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('is-loading')) return undefined;

    try {
      sessionStorage.setItem('ms-intro-v6', '1');
    } catch {
      // ignore
    }

    const landTimer = window.setTimeout(() => {
      setLanded(true);
    }, 1550);

    const leaveTimer = window.setTimeout(() => {
      root.classList.add('is-leaving');
    }, 2400);

    const doneTimer = window.setTimeout(() => {
      root.classList.remove('is-loading', 'is-leaving');
    }, 3200);

    return () => {
      window.clearTimeout(landTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const skip = () => {
    const root = document.documentElement;
    root.classList.add('is-leaving');
    window.setTimeout(() => {
      root.classList.remove('is-loading', 'is-leaving');
    }, 700);
  };

  return (
    <div className="preloader" aria-hidden="true" onClick={skip} role="presentation">
      {/* Subtle cricket pitch crease lines behind the toss */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/50" />
        <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-blue-200/35" />
      </div>

      <div className="preloader-inner relative flex h-full w-full flex-col items-center justify-center px-6">
        {/* True Volumetric 3D Cricket Coin Toss Stage */}
        <div className="coin-stage">
          <div className="coin-arc">
            <div className="coin-body">
              {/* Solid metallic thickness slices between front and back */}
              {EDGE_SLICES.map((z) => (
                <div
                  key={z}
                  className="coin-edge-slice"
                  style={{ transform: `translateZ(${z}px)` }}
                />
              ))}

              {/* HEADS — Raised Gold MS Emblem */}
              <div className="coin-face coin-heads">
                <div className="coin-inner-ring">
                  <span className="coin-micro">HEADS</span>
                  <span className="coin-monogram">MS</span>
                  <span className="coin-micro">PATIALA · IN</span>
                </div>
                <span className="coin-shine" />
              </div>

              {/* TAILS — Raised Silver Stumps & Ball Emblem */}
              <div className="coin-face coin-tails">
                <div className="coin-inner-ring coin-inner-ring--silver">
                  <span className="coin-micro coin-micro--silver">TAILS</span>
                  <svg viewBox="0 0 64 64" className="h-10 w-10 text-[#334155]" fill="none">
                    <path d="M22 14v36M32 14v36M42 14v36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M20 12h11M33 12h11" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="48" cy="46" r="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.8" />
                  </svg>
                  <span className="coin-micro coin-micro--silver">BUILD · SHIP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ground shadow that shrinks and softens as the coin arcs upward */}
          <div className="coin-shadow" />
        </div>

        {/* Status caption */}
        <div className="mt-10 text-center">
          <p className="font-display text-xl font-semibold tracking-tight text-white">
            {landed ? 'Maninder Singh' : 'Tossing the coin…'}
          </p>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-200/85">
            {landed ? 'Heads — Welcome in' : 'Cricket toss · Patiala'}
          </p>
        </div>

        <p className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.18em] text-blue-200/55">
          Tap anywhere to skip
        </p>
      </div>
    </div>
  );
}
