import { NextResponse } from "next/server";
import { servers } from "@/lib/servers";
import type { ServerStatus } from "@/lib/server-status";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const cache = new Map<string, { expires: number; promise: Promise<ServerStatus> }>();
async function queryStatus(host: string, port: number): Promise<ServerStatus> {
  try {
    const response = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(`${host}:${port}`)}`, {
      headers: { "User-Agent": "RX-Gaming website server status (site.rx-gaming.online)" },
      cache: "no-store", signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return { online: null };
    const data = await response.json();
    if (data.online === false) return { online: false };
    if (data.online !== true || !data.players || !Number.isSafeInteger(data.players.online) || data.players.online < 0 || !Number.isSafeInteger(data.players.max) || data.players.max < 0) return { online: null };
    // Ping responses may contain only a sample, or omit names altogether.
    // Keep only Java usernames; never expose UUIDs, MOTD text or raw markup.
    const names = new Map<string, string>();
    if (Array.isArray(data.players.list)) {
      for (const player of data.players.list.slice(0, 1000)) {
        if (names.size >= Math.min(data.players.online, 100)) break;
        if (typeof player?.name !== "string" || !/^[A-Za-z0-9_]{1,16}$/.test(player.name)) continue;
        const key = player.name.toLowerCase();
        if (!names.has(key)) names.set(key, player.name);
      }
    }
    return {
      online: true,
      playersOnline: data.players.online,
      maxPlayers: data.players.max,
      playerNames: [...names.values()].sort((a, b) => a.localeCompare(b)),
    };
  } catch { return { online: null }; }
}
export async function GET(request: Request) {
  const realm = servers.find(server => server.id === new URL(request.url).searchParams.get("server"));
  if (!realm) return NextResponse.json({ error: "Unknown server." }, { status: 400 });
  let entry = cache.get(realm.id);
  if (!entry || entry.expires < Date.now()) {
    entry = { expires: Date.now() + 30000, promise: queryStatus(realm.host, realm.port) };
    cache.set(realm.id, entry);
  }
  return NextResponse.json(await entry.promise, { headers: { "Cache-Control": "public, max-age=15" } });
}
