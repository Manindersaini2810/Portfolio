import { useEffect, useState } from 'react';

export default function Toast() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    let timer = 0;
    const onToast = (e) => {
      const next = e.detail?.message;
      if (!next) return;
      setMessage(next);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(''), 2500);
    };
    window.addEventListener('ms:toast', onToast);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('ms:toast', onToast);
    };
  }, []);

  if (!message) return null;

  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-[180] -translate-x-1/2" role="status" aria-live="polite">
      <div className="toast rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-xl">
        {message}
      </div>
    </div>
  );
}
