'use client';

import { useEffect, useRef, useState } from 'react';

const shortcuts = [
  { key: '1', id: 'work', label: 'Work' },
  { key: '2', id: 'value', label: 'Value' },
  { key: '3', id: 'process', label: 'Process' },
  { key: '4', id: 'writing', label: 'Writing' },
  { key: '5', id: 'contact', label: 'Contact' },
];

export function HomepageShortcuts() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    function navigate(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.isComposing ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target;
      if (target instanceof HTMLElement &&
          (target.isContentEditable || target.closest('input, textarea, select, [role="textbox"]'))) return;

      const shortcut = shortcuts.find(({ key }) => key === event.key);
      if (!shortcut) return;
      const section = document.getElementById(shortcut.id);
      if (!section) return;

      event.preventDefault();
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: 'start' });
    }

    window.addEventListener('keydown', navigate);
    return () => window.removeEventListener('keydown', navigate);
  }, [enabled]);

  return (
    <div className="folio-muted mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
      <nav className="flex flex-wrap gap-x-3 gap-y-2" aria-label="Homepage sections">
        {shortcuts.map(({ key, id, label }) => (
          <a key={id} href={`#${id}`} className="folio-link" aria-keyshortcuts={enabled ? key : undefined}>
            {enabled && <kbd className="folio-rule mr-1 rounded border px-1 font-mono">{key}</kbd>}
            {label}
          </a>
        ))}
      </nav>
      <label className="inline-flex cursor-pointer items-center gap-2">
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />
        Shortcuts
      </label>
    </div>
  );
}

export function CopyEmail({ email, className = 'folio-primary' }: { email: string; className?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(reset.current), []);

  async function copy() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
    reset.current = setTimeout(() => setStatus('idle'), 2200);
  }

  return (
    <>
      <button type="button" className={className} onClick={copy}>
        {status === 'copied' ? 'Copied' : 'Copy email'}
      </button>
      <span role="status" className={status === 'error' ? 'w-full text-sm' : 'sr-only'}>
        {status === 'copied' && 'Email copied to clipboard.'}
        {status === 'error' && `Copy unavailable. Email: ${email}`}
      </span>
    </>
  );
}
