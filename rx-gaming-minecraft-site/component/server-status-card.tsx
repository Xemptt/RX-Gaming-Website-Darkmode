"use client";

import { useId, useState } from "react";
import { useServerStatus } from "@/lib/use-server-status";
import { ServerStatusIndicator } from "@/component/servercounter";

export default function ServerStatusCard({ serverId, serverName }: { serverId: string; serverName: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { status, refresh } = useServerStatus(serverId);
  const names = status?.playerNames ?? [];
  const toggle = () => {
    if (!open) refresh();
    setOpen(value => !value);
  };

  let message = "";
  if (!status) message = "Checking online players…";
  else if (status.online === null) message = "We couldn't check this server. Please try again.";
  else if (!status.online) message = "This server is currently offline.";
  else if (status.playersOnline === 0) message = "No players are online right now.";
  else if (names.length === 0) message = "Players are online, but this server isn't sharing their names.";

  return <article className="bg-surface border-4 border-frame shadow-[4px_4px_0_#000]">
    <h3>
      <button type="button" aria-expanded={open} aria-controls={panelId}
        aria-label={`${serverName}: ${open ? "hide" : "show"} online players`}
        onClick={toggle}
        className="w-full p-4 sm:p-5 text-left space-y-4 hover:bg-surface-hover transition-colors">
        <span className="flex flex-wrap items-center gap-3">
          <span className="text-lg font-bold uppercase tracking-wide">{serverName}</span>
          <span className="px-2 py-1 border-2 border-accent-border bg-accent-soft text-accent text-[10px] font-bold uppercase">Modded Java</span>
        </span>
        <span className="flex flex-wrap items-center justify-between gap-3">
          <ServerStatusIndicator status={status} serverName={serverName} />
          <span className="text-xs font-bold text-accent underline underline-offset-4">{open ? "Hide players" : "View players"} <span aria-hidden="true">{open ? "−" : "+"}</span></span>
        </span>
      </button>
    </h3>
    <div id={panelId} hidden={!open} className="border-t-2 border-line p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-sm font-bold">Online players</h4>
        <button type="button" onClick={refresh} disabled={!status} aria-label={`Refresh ${serverName} players`}
          className="min-h-11 px-2 text-xs font-bold underline underline-offset-4 hover:text-accent">Refresh</button>
      </div>
      <div aria-live="polite" aria-busy={!status}>
        {message ? <p className="text-sm text-muted leading-relaxed">{message}</p> : <>
          <ul aria-label={`${serverName} player names`} className="max-h-64 overflow-y-auto space-y-2">
            {names.map(name => <li key={name.toLowerCase()} className="flex items-center gap-3 border-2 border-line bg-surface-muted px-3 py-2 text-sm">
              <span aria-hidden="true" className="w-2 h-2 shrink-0 bg-green-600" />
              <span className="font-bold break-all">{name}</span>
            </li>)}
          </ul>
          {names.length < (status?.playersOnline ?? 0) && <p className="mt-3 text-xs text-muted leading-relaxed">Showing {names.length} of {status?.playersOnline} reported players. A full player list isn't available here.</p>}
        </>}
      </div>
      <p className="text-xs text-muted leading-relaxed">Updates automatically. Status and names may be up to five minutes old.</p>
    </div>
  </article>;
}
