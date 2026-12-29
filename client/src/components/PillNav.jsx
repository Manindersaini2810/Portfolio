import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Code2,
  FolderGit2,
  Github,
  Home,
  Mail,
  Milestone,
  User,
} from 'lucide-react';
import MagnificationDock from './MagnificationDock.jsx';
import { site } from '../data/fallbackData.js';

export function BrandMark({ className = '' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--accent)" />
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="'Bricolage Grotesque', 'Inter', sans-serif"
        fontSize="13.5"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        MS
      </text>
    </svg>
  );
}

const SECTION_IDS = ['top', 'work', 'capabilities', 'journey', 'about', 'certifications', 'contact'];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function PillNav() {
  const [current, setCurrent] = useState('top');
  const [isCompact, setIsCompact] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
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

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const iconSize = isCompact ? 16 : 19;

  const dockItems = useMemo(
    () => [
      {
        id: 'top',
        icon: <Home size={iconSize} />,
        label: 'Home',
        active: current === 'top',
        onClick: () => scrollToSection('top'),
      },
      {
        id: 'work',
        icon: <FolderGit2 size={iconSize} />,
        label: 'Projects',
        active: current === 'work',
        onClick: () => scrollToSection('work'),
      },
      {
        id: 'capabilities',
        icon: <Code2 size={iconSize} />,
        label: 'Skills',
        active: current === 'capabilities',
        onClick: () => scrollToSection('capabilities'),
      },
      {
        id: 'journey',
        icon: <Milestone size={iconSize} />,
        label: 'Journey',
        active: current === 'journey',
        onClick: () => scrollToSection('journey'),
      },
      {
        id: 'about',
        icon: <User size={iconSize} />,
        label: 'About',
        active: current === 'about',
        onClick: () => scrollToSection('about'),
      },
      {
        id: 'certifications',
        icon: <Award size={iconSize} />,
        label: 'Certificates',
        active: current === 'certifications',
        onClick: () => scrollToSection('certifications'),
      },
      {
        id: 'contact',
        icon: <Mail size={iconSize} />,
        label: 'Contact',
        active: current === 'contact',
        onClick: () => scrollToSection('contact'),
      },
      {
        id: 'github',
        icon: <Github size={iconSize} />,
        label: 'GitHub',
        active: false,
        onClick: () => window.open(site.github, '_blank', 'noopener,noreferrer'),
      },
    ],
    [current, iconSize],
  );

  return (
    <>
      {/* Top scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-transparent"
      >
        <span
          ref={progressRef}
          className="block h-full w-full origin-left scale-x-0 bg-accent"
        />
      </div>

      {/* Minimal top header bar (brand + resume/CTA) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
        <div className="mx-auto flex max-w-[86rem] items-center justify-between gap-3">
          <a
            href="#top"
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-line bg-white/85 px-4 py-2 text-ink shadow-sm backdrop-blur-md transition-colors hover:border-blue-300"
          >
            <BrandMark className="mark h-5 w-5" />
            <span className="font-display text-[0.98rem] font-semibold tracking-tight">
              {site.name}
            </span>
          </a>

          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href={site.resume}
              download
              className="hidden rounded-full border border-line bg-white/85 px-4 py-2 text-sm font-medium text-mute shadow-sm backdrop-blur-md transition-colors hover:border-blue-300 hover:text-accent sm:inline-flex"
            >
              Resume ↓
            </a>
            <a
              href="#contact"
              className="btn-fill rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-sm shadow-blue-600/20 hover:text-white"
              style={{ '--fill': 'var(--ink)' }}
            >
              Say hi
            </a>
          </div>
        </div>
      </header>

      {/* Bottom-center macOS-style MagnificationDock navbar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-2 sm:bottom-5">
        <MagnificationDock
          items={dockItems}
          panelHeight={isCompact ? 50 : 62}
          baseItemSize={isCompact ? 34 : 44}
          magnification={isCompact ? 46 : 66}
          distance={isCompact ? 110 : 170}
        />
      </div>
    </>
  );
}
