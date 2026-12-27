import { useEffect, useRef, useState } from 'react';
import { BrandMark } from './PillNav.jsx';
import Magnetic from './fx/Magnetic.jsx';
import Reveal from './fx/Reveal.jsx';
import { copyText, toast } from '../lib/bus.js';
import { contactTopics, site } from '../data/fallbackData.js';

function Clock() {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

export default function Contact() {
  const [topic, setTopic] = useState(contactTopics[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const messageRef = useRef(null);

  useEffect(() => {
    const onCompose = (e) => {
      const { topic: t, message: m } = e.detail || {};
      if (t && contactTopics.includes(t)) setTopic(t);
      if (m) setMessage(m);
      setStatus('idle');
      setFeedback('');
      window.setTimeout(() => {
        const el = messageRef.current;
        if (!el) return;
        el.focus({ preventScroll: true });
        el.setSelectionRange(el.value.length, el.value.length);
      }, 650);
    };
    window.addEventListener('ms:compose', onCompose);
    return () => window.removeEventListener('ms:compose', onCompose);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus('error');
      setFeedback('Please enter your name.');
      return;
    }
    if (!email.includes('@')) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setFeedback('Write a short message (at least 10 characters).');
      return;
    }

    const su = encodeURIComponent(`${topic} — ${name.trim()}`);
    const bd = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`);
    window.location.href = `mailto:${site.email}?subject=${su}&body=${bd}`;
    setStatus('success');
    setFeedback('Opened your email app with the message ready to send. Or click "Open in Gmail" below.');
    toast('Ready to send');
  };

  const openGmail = () => {
    const su = encodeURIComponent(`${topic} — ${name.trim() || 'Hello'}`);
    const bd = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`);
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${su}&body=${bd}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const copyEmail = async (addr) => {
    if (await copyText(addr)) toast('Email copied');
  };

  return (
    <footer
      id="contact"
      className="mt-24 md:mt-32"
      style={{ background: 'var(--blue-band)', color: 'var(--blue-band-ink)' }}
    >
      <div className="shell pb-28 pt-20 md:pb-32 md:pt-28">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 text-xs font-medium text-blue-200">
            <span className="h-2 w-2 rounded-full bg-blue-300" />
            <span>Contact · Always happy to chat</span>
          </p>
          <h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,6.8vw,6rem)] text-white">
            Want to work together or just say hi?
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="label text-blue-200">Email me directly</p>
            <div className="mt-4 space-y-3.5">
              {[site.email, site.personalEmail].map((addr) => (
                <div key={addr} className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${addr}`}
                    className="font-display text-lg font-medium text-white transition-colors hover:text-blue-200 sm:text-xl"
                  >
                    {addr}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyEmail(addr)}
                    className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-medium text-blue-100 transition-colors hover:bg-white hover:text-[#0f2964]"
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-white">
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="draw inline-flex gap-1 pb-1 hover:text-blue-200">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="draw inline-flex gap-1 pb-1 hover:text-blue-200">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="draw inline-flex gap-1 pb-1 hover:text-blue-200">
                  Poetry ({site.instagramHandle}) ↗
                </a>
              </li>
              <li>
                <a href={site.resume} download className="draw inline-flex gap-1 pb-1 hover:text-blue-200">
                  Resume (PDF) ↓
                </a>
              </li>
            </ul>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/20 pt-6">
              <div>
                <dt className="label text-blue-200">Location</dt>
                <dd className="mt-2 text-sm text-white">{site.location}</dd>
              </div>
              <div>
                <dt className="label text-blue-200">Time (IST)</dt>
                <dd className="mt-2 text-sm text-white">
                  <Clock />
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/20 bg-white/[0.06] p-6 md:p-9"
            >
              <fieldset>
                <legend className="text-xs font-medium text-blue-200">What is this about?</legend>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {contactTopics.map((t) => (
                    <label key={t} className="cursor-pointer">
                      <input
                        type="radio"
                        name="topic"
                        value={t}
                        checked={topic === t}
                        onChange={() => setTopic(t)}
                        className="peer sr-only"
                      />
                      <span className="inline-flex rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-blue-100 transition-colors hover:border-white peer-checked:border-white peer-checked:bg-white peer-checked:text-[#0f2964]">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-blue-200">Your name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className="field mt-1.5"
                    placeholder="Alex"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-blue-200">Your email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="field mt-1.5"
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="text-xs font-medium text-blue-200">Message</span>
                <textarea
                  ref={messageRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="field mt-1.5 resize-none"
                  placeholder="Write your message here..."
                  required
                />
              </label>

              {feedback ? (
                <p
                  role="status"
                  className={`mt-4 text-sm ${status === 'success' ? 'text-blue-200' : 'text-amber-200'}`}
                >
                  {feedback}
                </p>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-fill inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0f2964] hover:text-white disabled:opacity-60"
                    style={{ '--fill': '#2563eb' }}
                  >
                    {status === 'sending' ? 'Sending...' : 'Send message'} <span className="arrow">↗</span>
                  </button>
                </Magnetic>
                <button
                  type="button"
                  onClick={openGmail}
                  className="rounded-full border border-white/25 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white"
                >
                  Open in Gmail
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/20 pt-6 text-xs text-blue-200/80 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5 text-white">
            <BrandMark className="h-4 w-4" />© 2026 {site.name}
          </p>
          <p>Thanks for stopping by.</p>
          <a href="#top" className="draw self-start pb-1 text-white hover:text-blue-200 sm:self-auto">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
