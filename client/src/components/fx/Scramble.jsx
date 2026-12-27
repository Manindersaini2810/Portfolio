import { useEffect, useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

export default function Scramble({ text }) {
  const [shown, setShown] = useState(text);
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const trigger = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cancelAnimationFrame(raf.current);
    let frame = 0;
    const total = text.length * 3;
    const tick = () => {
      frame += 1;
      const resolved = Math.floor(frame / 3);
      setShown(
        text
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' ';
            if (i < resolved) return ch;
            return CHARS[(frame + i * 7) % CHARS.length];
          })
          .join(''),
      );
      if (frame < total) raf.current = requestAnimationFrame(tick);
      else setShown(text);
    };
    raf.current = requestAnimationFrame(tick);
  };

  return (
    <span onPointerEnter={trigger} className="inline-block">
      {shown}
    </span>
  );
}
