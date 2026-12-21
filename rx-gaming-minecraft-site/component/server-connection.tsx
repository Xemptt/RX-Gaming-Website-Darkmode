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

  return <div id={profile ? "join" : undefined} className={profile ? "panel flex flex-col gap-4 scroll-mt-6" : "flex flex-col gap-3 mt-auto"}>
    {profile ? <h2 className="font-bold text-lg">Server address</h2> :
      <ServerCounter serverId={server.id} serverName={server.name} />}
    <div className="flex items-center gap-1 pl-3 pr-1 py-1 bg-surface-muted border border-line">
      <p className="flex-1 text-sm xl:text-base font-semibold select-all break-all">{address}</p>
      <button type="button" onClick={() => void copy()} aria-label={`Copy ${server.name} IP`}
        title="Copy IP address" className="shrink-0 size-11 grid place-items-center text-accent hover:bg-surface-hover">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 9h12v12H9zM15 6V3H3v12h3" />
        </svg>
      </button>
    </div>
    <p role="status" className="text-sm text-muted empty:hidden">{message}</p>
  </div>;
}
