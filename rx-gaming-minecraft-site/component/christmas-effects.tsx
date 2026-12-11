"use client";

import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";

const storageKey = "rx-christmas-effects";
const EffectsContext = createContext({ enabled: false, ready: false, reducedMotion: true, toggle: () => {} });
export const useChristmasEffects = () => useContext(EffectsContext);

// Deterministic positions keep server and client markup identical.
const flakes = Array.from({ length: 48 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  "--snow-size": `${2 + index % 4}px`,
  "--snow-opacity": 0.3 + (index % 5) * 0.1,
  "--snow-duration": `${12 + index % 9 * 1.5}s`,
  "--snow-delay": `${-(index * 3.7 % 24)}s`,
  "--snow-drift": `${(index % 2 ? 1 : -1) * (20 + index % 5 * 8)}px`,
}) as CSSProperties);

export default function ChristmasEffectsProvider({ active, children }: { active: boolean; children: ReactNode }) {
  const [preferred, setPreferred] = useState(true);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    if (!active) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    const syncStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setPreferred(event.newValue !== "off");
    };
    try { setPreferred(localStorage.getItem(storageKey) !== "off"); } catch {}
    syncMotion();
    setReady(true);
    media.addEventListener("change", syncMotion);
    window.addEventListener("storage", syncStorage);
    return () => {
      media.removeEventListener("change", syncMotion);
      window.removeEventListener("storage", syncStorage);
    };
  }, [active]);

  const enabled = active && ready && preferred && !reducedMotion;
  useEffect(() => {
    document.documentElement.dataset.christmasMotion = enabled ? "on" : "off";
    return () => { delete document.documentElement.dataset.christmasMotion; };
  }, [enabled]);

  const toggle = () => {
    if (!ready || reducedMotion) return;
    const next = !preferred;
    setPreferred(next);
    try { localStorage.setItem(storageKey, next ? "on" : "off"); } catch {}
  };

  return <EffectsContext.Provider value={{ enabled, ready, reducedMotion, toggle }}>
    {children}
    {enabled && <div className="christmas-snowfall" aria-hidden="true">
      {flakes.map((style, index) => <span key={index} className="christmas-snowflake" style={style} />)}
    </div>}
  </EffectsContext.Provider>;
}
