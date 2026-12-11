"use client";

import type { CSSProperties } from "react";
import { useChristmasEffects } from "@/component/christmas-effects";

export default function ChristmasLights() {
  const { enabled, ready, reducedMotion, toggle } = useChristmasEffects();
  return <div className="christmas-decoration-bar">
    <div className="christmas-lights" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => <span key={index} style={{
        "--twinkle-delay": `${-(index % 7) * 0.65}s`,
        "--twinkle-duration": `${3.5 + index % 5 * 0.45}s`,
      } as CSSProperties} />)}
    </div>
    <button type="button" onClick={toggle} aria-pressed={enabled} disabled={!ready || reducedMotion}
      aria-label="Snow and twinkling lights"
      title={reducedMotion ? "Animations are off to match your reduced-motion setting" : `${enabled ? "Pause" : "Start"} snow and twinkling lights`}
      className="christmas-effects-toggle">
      Effects: {enabled ? "On" : "Off"}
    </button>
  </div>;
}
