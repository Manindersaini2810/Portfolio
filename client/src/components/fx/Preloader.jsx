import { useEffect } from 'react';

export default function Preloader() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('is-loading')) return undefined;

    try {
      sessionStorage.setItem('ms-intro-v3', '1');
    } catch {
      // ignore
    }

    const leaveTimer = window.setTimeout(() => {
      root.classList.add('is-leaving');
    }, 850);

    const doneTimer = window.setTimeout(() => {
      root.classList.remove('is-loading', 'is-leaving');
    }, 1650);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-inner flex h-full w-full flex-col items-center justify-center gap-5 px-6">
        <div className="preloader-stack">
          <span />
          <span />
          <span />
        </div>
        <p className="text-sm font-medium tracking-wide text-blue-100">Maninder Singh</p>
      </div>
    </div>
  );
}
