const COPIED_DURATION_MS = 1800;
const COPIED_CLASSES = ['text-emerald-700', 'border-emerald-200', 'bg-emerald-50'];
const IDLE_CLASSES = ['text-neutral-500', 'border-neutral-200', 'bg-ifmsa-surface/70'];

const buttonTimers = new WeakMap<HTMLButtonElement, number>();

declare global {
  interface Window {
    __ifmsaCopyEmailBound?: boolean;
  }
}

function getLiveRegion(): HTMLElement {
  const existing = document.getElementById('ifmsa-copy-live');
  if (existing) return existing;
  const region = document.createElement('div');
  region.id = 'ifmsa-copy-live';
  region.className = 'sr-only';
  region.setAttribute('aria-live', 'polite');
  document.body.appendChild(region);
  return region;
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for non-HTTPS or restricted contexts
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}

function setButtonCopied(btn: HTMLButtonElement, copied: boolean): void {
  const copyIcon = btn.querySelector<SVGElement>('[data-copy-icon]');
  const checkIcon = btn.querySelector<SVGElement>('[data-check-icon]');
  const label = btn.querySelector<HTMLElement>('[data-copy-label]');

  copyIcon?.classList.toggle('hidden', copied);
  checkIcon?.classList.toggle('hidden', !copied);

  if (label) {
    label.textContent = copied ? 'Copied' : 'Copy';
  }

  COPIED_CLASSES.forEach((cls) => btn.classList.toggle(cls, copied));
  IDLE_CLASSES.forEach((cls) => btn.classList.toggle(cls, !copied));
}

async function handleCopyClick(btn: HTMLButtonElement): Promise<void> {
  const email = btn.getAttribute('data-copy-email')?.trim();
  if (!email) return;

  const ok = await copyText(email);
  if (!ok) return;

  const priorTimer = buttonTimers.get(btn);
  if (priorTimer !== undefined) {
    window.clearTimeout(priorTimer);
  }

  setButtonCopied(btn, true);
  const live = getLiveRegion();
  live.textContent = `Copied ${email} to clipboard`;

  const timer = window.setTimeout(() => {
    setButtonCopied(btn, false);
    buttonTimers.delete(btn);
  }, COPIED_DURATION_MS);

  buttonTimers.set(btn, timer);
}

export function initCopyEmail(): void {
  if (typeof window === 'undefined' || window.__ifmsaCopyEmailBound) return;
  window.__ifmsaCopyEmailBound = true;

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest<HTMLButtonElement>('button[data-copy-email]');
    if (!btn) return;
    event.preventDefault();
    void handleCopyClick(btn);
  });
}
