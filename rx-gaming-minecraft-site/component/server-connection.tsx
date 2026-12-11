"use client";

import { useState } from "react";
import ServerCounter from "@/component/servercounter";
import { serverAddress, type ServerListing } from "@/lib/servers";

export default function ServerConnection({ server }: { server: ServerListing }) {
  const [message, setMessage] = useState("");
  const address = serverAddress(server);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setMessage(`Copied ${address}.`);
    } catch {
      setMessage(`Couldn't copy automatically. Select and copy the address above.`);
    }
  };

  return <div className="space-y-4">
    <ServerCounter serverId={server.id} serverName={server.name} />
    <p className="font-bold select-all break-all border-2 border-line bg-surface-muted p-3">{address}</p>
    <button type="button" className="action-button" onClick={() => void copy()}>Copy {server.name} IP</button>
    <p role="status" className="text-xs text-muted min-h-4">{message}</p>
  </div>;
}
