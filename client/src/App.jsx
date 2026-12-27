import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PillNav from './components/PillNav.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import Capabilities from './components/Capabilities.jsx';
import Journey from './components/Journey.jsx';
import About from './components/About.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Marquee from './components/fx/Marquee.jsx';
import Preloader from './components/fx/Preloader.jsx';
import Toast from './components/fx/Toast.jsx';
import { toolkit } from './data/fallbackData.js';

function LandingPage({ scrollTo }) {
  useEffect(() => {
    if (!scrollTo) return;
    const timer = window.setTimeout(() => {
      document.getElementById(scrollTo)?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [scrollTo]);

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to projects
      </a>

      <Preloader />
      <PillNav />

      <main>
        <Hero />

        {/* Blue & ice-blue ticker ribbon */}
        <section
          aria-label="Tools I use"
          className="relative mt-14 overflow-hidden border-y border-blue-100 bg-accent-soft py-4 md:mt-20"
        >
          <Marquee items={toolkit} />
        </section>

        <Work />
        <Capabilities />
        <Journey />
        <About />
        <Certifications />
      </main>

      <Contact />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home.exe" element={<LandingPage scrollTo="top" />} />
        <Route path="/projects.sys" element={<LandingPage scrollTo="work" />} />
        <Route path="/certs.dat" element={<LandingPage scrollTo="certifications" />} />
        <Route path="/contact.sh" element={<LandingPage scrollTo="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
