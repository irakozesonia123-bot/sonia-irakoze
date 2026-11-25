"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Accessibility, Minus, Plus, RotateCcw, X } from "lucide-react";

/**
 * Accessibility preferences: text size, high contrast, reading mode, and reduced motion.
 * Preferences live as attributes on <html> (applied before first paint by the head script in
 * layout.tsx) and in localStorage under STORAGE_KEY. If storage is unavailable, changes still
 * apply for the current page view.
 */

export const STORAGE_KEY = "a11y";
export const SIZES = [100, 125, 150, 175, 200] as const;
type Prefs = { text: number; contrast: boolean; reading: boolean; motion: boolean };
const DEFAULTS: Prefs = { text: 100, contrast: false, reading: false, motion: false };

function readPrefs(): Prefs {
  const d = document.documentElement;
  const t = Number(d.getAttribute("data-text"));
  return {
    text: (SIZES as readonly number[]).includes(t) ? t : 100,
    contrast: d.hasAttribute("data-contrast"),
    reading: d.hasAttribute("data-reading"),
    motion: d.getAttribute("data-motion") === "reduce",
  };
}

function applyPrefs(p: Prefs) {
  const d = document.documentElement;
  if (p.text === 100) d.removeAttribute("data-text");
  else d.setAttribute("data-text", String(p.text));
  d.toggleAttribute("data-contrast", p.contrast);
  d.toggleAttribute("data-reading", p.reading);
  if (p.motion) d.setAttribute("data-motion", "reduce");
  else d.removeAttribute("data-motion");
  if (p.motion) d.removeAttribute("data-intro");
  try {
    const changed = p.text !== 100 || p.contrast || p.reading || p.motion;
    if (changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

export function AccessibilityButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [osReduce, setOsReduce] = useState(false);
  const [status, setStatus] = useState("");
  const [tipHidden, setTipHidden] = useState(false);
  const titleId = useId();

  // Fallback for pages rendered without the head script (such as an error page): apply any
  // saved preferences once on mount.
  useEffect(() => {
    try {
      const d = document.documentElement;
      if (["data-text", "data-contrast", "data-reading", "data-motion"].some((a) => d.hasAttribute(a))) return;
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return;
      applyPrefs({
        text: (SIZES as readonly number[]).includes(saved.text) ? saved.text : 100,
        contrast: saved.contrast === true,
        reading: saved.reading === true,
        motion: saved.motion === true,
      });
    } catch {}
  }, []);

  // Follow the operating-system motion setting while the page is open.
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setOsReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const show = useCallback(() => {
    const d = dialog.current;
    if (!d || d.open) return;
    setPrefs(readPrefs());
    setStatus("");
    d.showModal();
    setOpen(true);
  }, []);

  const dismiss = useCallback(() => {
    const d = dialog.current;
    if (d?.open) d.close();
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  }, []);

  // Search can open the panel too.
  useEffect(() => {
    const onOpen = () => show();
    window.addEventListener("open-a11y", onOpen);
    return () => window.removeEventListener("open-a11y", onOpen);
  }, [show]);

  // Keep the panel inside the visible viewport when the onscreen keyboard or zoom changes it.
  useEffect(() => {
    const d = dialog.current;
    const vv = window.visualViewport;
    if (!open || !d || !vv) return;
    const fit = () => d.style.setProperty("--vvh", `${Math.round(vv.height)}px`);
    fit();
    vv.addEventListener("resize", fit);
    return () => vv.removeEventListener("resize", fit);
  }, [open]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => { setOpen(false); };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const update = (next: Partial<Prefs>) => {
    const p = { ...prefs, ...next };
    setPrefs(p);
    applyPrefs(p);
  };

  const step = (dir: 1 | -1) => {
    const i = SIZES.indexOf(prefs.text as (typeof SIZES)[number]) + dir;
    if (i < 0 || i >= SIZES.length) return;
    update({ text: SIZES[i] });
    setStatus(`Text size ${SIZES[i]}%`);
  };

  const reset = () => {
    update(DEFAULTS);
    setStatus("Preferences reset. Text size 100%.");
  };

  // Escape always closes (Chrome can skip the native close after repeated Escapes), and Tab
  // stays inside the panel.
  const onKeyDown = (e: ReactKeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "Escape") { e.preventDefault(); dismiss(); return; }
    if (e.key !== "Tab") return;
    const f = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button") ?? []);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const atMin = prefs.text === SIZES[0];
  const atMax = prefs.text === SIZES[SIZES.length - 1];
  const motionOn = prefs.motion || osReduce;

  return (
    <>
      <span className="relative">
        <button
          ref={opener}
          type="button"
          onClick={show}
          onKeyDown={(e) => e.key === "Escape" && setTipHidden(true)}
          onMouseLeave={() => setTipHidden(false)}
          onBlur={() => setTipHidden(false)}
          aria-label="Accessibility"
          aria-haspopup="dialog"
          aria-expanded={open}
          className="a11y-opener grid h-[40px] w-[40px] place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <Accessibility className="h-[19px] w-[19px]" aria-hidden />
        </button>
        <span
          aria-hidden
          data-hidden={tipHidden || open ? "" : undefined}
          className="a11y-tip pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-bg shadow-lg"
        >
          Accessibility
        </span>
      </span>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dismiss()}
        className="a11y-panel rounded-3xl border border-line-strong bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/25"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface px-[18px] py-[10px]">
          <h2 id={titleId} className="min-w-0 font-display text-[1.2rem] font-bold leading-tight keep-words">Accessibility</h2>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close accessibility preferences"
            className="grid h-[44px] w-[44px] flex-none place-items-center rounded-full text-ink-2 ring-1 ring-line transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <X className="h-[20px] w-[20px]" aria-hidden />
          </button>
        </div>

        <div className="space-y-[10px] p-[12px]">
          {/* Text size */}
          <div className="rounded-2xl bg-sky/70 p-[14px] ring-1 ring-line" role="group" aria-labelledby={`${titleId}-size`}>
            <p id={`${titleId}-size`} className="font-semibold">Text size</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-[10px]">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-disabled={atMin}
                aria-label="Decrease text size"
                className="grid h-[44px] w-[44px] flex-none place-items-center rounded-full bg-surface text-ink ring-1 ring-line-strong transition-colors hover:bg-surface-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-45 aria-disabled:hover:bg-surface"
              >
                <Minus className="h-[20px] w-[20px]" aria-hidden />
              </button>
              <span className="min-w-[4.5ch] flex-1 text-center font-display text-2xl font-bold tabular-nums keep-words" aria-hidden>{prefs.text}%</span>
              <span className="sr-only">Current text size {prefs.text}%</span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-disabled={atMax}
                aria-label="Increase text size"
                className="grid h-[44px] w-[44px] flex-none place-items-center rounded-full bg-surface text-ink ring-1 ring-line-strong transition-colors hover:bg-surface-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-45 aria-disabled:hover:bg-surface"
              >
                <Plus className="h-[20px] w-[20px]" aria-hidden />
              </button>
            </div>
          </div>

          <Switch
            id={`${titleId}-contrast`}
            label="High contrast"
            description="Stronger text, borders, and focus outlines."
            checked={prefs.contrast}
            onChange={(v) => update({ contrast: v })}
            tone="bg-rose-soft/70"
          />
          <Switch
            id={`${titleId}-reading`}
            label="Reading mode"
            description="Simple font and more spacious text."
            checked={prefs.reading}
            onChange={(v) => update({ reading: v })}
            tone="bg-lav/80"
          />
          <Switch
            id={`${titleId}-motion`}
            label="Reduce motion"
            description={osReduce ? "Your device is set to reduce motion, so motion stays reduced here." : "Stops the flower breeze, the welcome animation, and animated transitions."}
            checked={motionOn}
            locked={osReduce}
            onChange={(v) => update({ motion: v })}
            tone="bg-sky/70"
          />

          <button
            type="button"
            onClick={reset}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2 font-semibold text-ink transition-colors hover:border-ink"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Reset preferences
          </button>
          <p className="text-center text-sm text-ink-3">Your light or dark theme stays as you set it.</p>
          <p role="status" className="sr-only">{status}</p>
        </div>
      </dialog>
    </>
  );
}

function Switch({ id, label, description, checked, onChange, locked, tone }: {
  id: string; label: string; description: string; checked: boolean; onChange: (v: boolean) => void; locked?: boolean; tone: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={`${id}-l`}
      aria-describedby={`${id}-d`}
      aria-disabled={locked || undefined}
      onClick={() => !locked && onChange(!checked)}
      className={`flex w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl p-[14px] text-left ring-1 ring-line transition-colors hover:ring-line-strong aria-disabled:cursor-not-allowed ${tone}`}
    >
      <span className="min-w-0 flex-1 basis-[11rem]">
        <span id={`${id}-l`} className="block font-semibold">{label}</span>
        <span id={`${id}-d`} className="mt-0.5 block text-sm leading-snug text-ink-2">{description}</span>
      </span>
      <span className="ml-auto flex flex-none flex-col items-center gap-1">
        <span className="switch-track" aria-hidden><span className="switch-thumb" /></span>
        <span className="text-xs font-bold uppercase tracking-wide text-ink-2" aria-hidden>{checked ? "On" : "Off"}</span>
      </span>
    </button>
  );
}
