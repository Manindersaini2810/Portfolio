export function compose(detail) {
  window.dispatchEvent(new CustomEvent('ms:compose', { detail }));
  const el = document.getElementById('contact');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export function toast(message) {
  window.dispatchEvent(new CustomEvent('ms:toast', { detail: { message } }));
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

let lockCount = 0;
export function lockScroll(locked) {
  lockCount = Math.max(0, lockCount + (locked ? 1 : -1));
  document.documentElement.style.overflow = lockCount > 0 ? 'hidden' : '';
}
