"use client";

import { useState } from "react";
import ServerCounter from "@/component/servercounter";
import { serverAddress, type ServerListing } from "@/lib/servers";

export default function ServerConnection({ server, profile = false }: { server: ServerListing; profile?: boolean }) {
  const [message, setMessage] = useState("");
  const address = serverAddress(server);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setMessage(profile ? "IP address copied" : `Copied ${address}.`);
    } catch {
      setMessage(`Couldn't copy automatically. Select and copy the address above.`);
    }
  };

  if (profile) return <div id="join" className="scroll-mt-6 border-4 border-frame bg-[#22D3EE]/10 px-4 py-5 md:px-3 lg:px-4 shadow-[6px_6px_0_#000] text-center">
    <h2 className="font-black uppercase text-xs text-muted mb-2">Server address</h2>
    <p className="font-black text-sm md:text-xs lg:text-sm text-foreground bg-surface border-2 border-frame py-2 select-all break-all">{address}</p>
    <button type="button" onClick={() => void copy()} aria-label={`Copy ${server.name} IP`}
      className="mt-1 py-2 text-xs text-muted font-bold uppercase underline underline-offset-4 hover:text-accent">
      Copy IP address
    </button>
    <p role="status" className="mt-2 text-xs text-muted empty:hidden">{message}</p>
  </div>;

  return <div className="space-y-4">
    <ServerCounter serverId={server.id} serverName={server.name} />
    <p className="font-bold select-all break-all border-2 border-line bg-surface-muted p-3">{address}</p>
    <button type="button" className="action-button" onClick={() => void copy()}>Copy {server.name} IP</button>
    <p role="status" className="text-xs text-muted min-h-4">{message}</p>
  </div>;
}
