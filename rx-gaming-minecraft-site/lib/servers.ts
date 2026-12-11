import { realms } from "./realms";

// Server listings are separate from Tebex realms: a new server need not have a shop.
export const atm10Tts = {
  id: "atm10-tts",
  name: "All the Mods 10 TTS",
  host: "play.rx-gaming.online",
  port: 25569,
  version: "1.21.1",
  modpackName: "All the Mods 10: To the Sky",
  modpackUrl: "https://www.curseforge.com/minecraft/modpacks/all-the-mods-10-sky",
  summary: "Start with a floating island and build your way into a world of technology, magic and automation.",
} as const;

export const servers = [...realms, atm10Tts];

export type ServerListing = (typeof servers)[number];
export function serverAddress(server: ServerListing) {
  return `${server.host}:${server.port}`;
}
