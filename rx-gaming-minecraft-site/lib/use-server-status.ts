"use client";

import { useEffect, useState } from "react";
import type { ServerStatus } from "./server-status";

export function useServerStatus(serverId: string) {
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    let current: AbortController | null = null;
    const refresh = async () => {
      current?.abort();
      const controller = new AbortController();
      current = controller;
      const timeout = setTimeout(() => controller.abort(), 10000);
      try {
        const response = await fetch(`/api/server-status?server=${encodeURIComponent(serverId)}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Status unavailable");
        const data: ServerStatus = await response.json();
        if (active && current === controller) setStatus(data);
      } catch {
        if (active && current === controller) setStatus({ online: null });
      } finally {
        clearTimeout(timeout);
      }
    };
    const refreshWhenVisible = () => { if (document.visibilityState === "visible") void refresh(); };
    setStatus(null);
    void refresh();
    const timer = setInterval(refreshWhenVisible, 60000);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      active = false;
      current?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [serverId, revision]);

  return { status, refresh: () => setRevision(value => value + 1) };
}
