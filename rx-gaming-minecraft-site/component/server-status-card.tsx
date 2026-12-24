"use client";

import { useId, useState } from "react";
import Image from "next/image";
import type { realms } from "@/lib/realms";
import { useServerStatus } from "@/lib/use-server-status";
import { ServerStatusIndicator } from "@/component/servercounter";

export default function ServerStatusCard({ server }: { server: (typeof realms)[number] }) {
  const { id: serverId, name: serverName } = server;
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

  return <article className="frame">
    <h3>
      <button type="button" aria-expanded={open} aria-controls={panelId}
        aria-label={`${serverName}: ${open ? "hide" : "show"} online players`}
        onClick={toggle}
        className="flex w-full md:min-h-[153px] items-center text-left font-sans hover:bg-surface-hover transition-colors">
        <span className="hidden lg:block relative w-[38%] xl:w-1/3 self-stretch overflow-hidden">
          <Image src={server.banner} alt="" fill sizes="(min-width: 1024px) 280px, 1px" className="object-cover" />
        </span>
        <span className="flex-1 p-4 xl:p-6 space-y-3 md:space-y-5">
          <span className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-base lg:text-xl font-bold">{serverName}</span>
            <span className="tag">Java {server.version}</span>
          </span>
          <span className="flex flex-wrap items-center justify-between gap-2">
            <ServerStatusIndicator status={status} serverName={serverName} />
            <span className="text-sm font-semibold text-accent">{open ? "Hide players" : "View players"} <span aria-hidden="true">{open ? "−" : "+"}</span></span>
          </span>
        </span>
      </button>
    </h3>
    <div id={panelId} hidden={!open} className="border-t border-line p-4 sm:p-5 space-y-3">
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
