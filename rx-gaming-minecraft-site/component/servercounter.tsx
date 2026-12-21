"use client";
import { useServerStatus } from "@/lib/use-server-status";
import type { ServerStatus } from "@/lib/server-status";

export function ServerStatusIndicator({ status, serverName }: { status: ServerStatus | null; serverName: string }) {
  const label = !status ? "Checking…" : status.online === true ? `${status.playersOnline}/${status.maxPlayers} players` : status.online === false ? "Offline" : "Status unavailable";
  return <span role="status" aria-label={`${serverName}: ${label}`} className="font-sans text-muted text-sm font-semibold flex items-center gap-2">
    <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${status?.online ? "bg-green-600" : "bg-stone-400"}`} />{label}
  </span>;
}

export default function ServerCounter({ serverId, serverName }: { serverId: string; serverName: string }) {
  const { status } = useServerStatus(serverId);
  return <ServerStatusIndicator status={status} serverName={serverName} />;
}
