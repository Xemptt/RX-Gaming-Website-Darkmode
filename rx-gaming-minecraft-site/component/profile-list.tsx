"use client";

import { useState } from "react";

export default function ProfileList({ items, banned = false }: {
  items: readonly string[];
  banned?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const id = banned ? "banned-items-list" : "modpack-list";
  const title = banned ? "Banned Items List" : "Featured Mods List";

  return <section className="border-4 border-frame bg-surface shadow-[6px_6px_0_#000]">
    <h2>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
        className="w-full p-4 sm:p-6 flex items-center justify-between gap-2 text-left font-black text-lg sm:text-xl uppercase border-b-4 border-frame hover:bg-surface-hover active:bg-surface-muted">
        {title}
        <svg aria-hidden="true" className={`w-6 h-6 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
          <path strokeLinecap="square" strokeLinejoin="miter" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </h2>
    <div id={id} hidden={!open} className="bg-surface-muted">
      {banned && items.length === 0 ? <p className="p-6 text-sm text-muted">There are currently no banned items.</p> :
        <ul className={`p-6 space-y-3 font-bold text-xs uppercase ${banned ? "max-h-80 overflow-y-auto custom-scrollbar" : ""}`}>
          {items.map(item => <li key={item} className="flex items-center gap-2 py-1 border-b border-dashed border-line last:border-0">
            <span aria-hidden="true" className={banned ? "text-red-500 text-sm" : "text-[#22D3EE] text-sm"}>{banned ? "✕" : "▶"}</span>
            <span className="min-w-0 [overflow-wrap:anywhere] tracking-wide">{item}</span>
          </li>)}
        </ul>}
    </div>
  </section>;
}
