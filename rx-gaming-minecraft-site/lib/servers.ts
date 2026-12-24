export const insanecraft = { id: "insanecraft", name: "Insanecraft", host: "play.rx-gaming.online", port: 25568, version: "1.12.2" } as const;
export const rlcraft = { id: "rlcraft", name: "RLCraft", host: "play.rx-gaming.online", port: 25565, version: "1.12.2" } as const;
export const atm10Tts = {
  id: "atm10-tts",
  name: "All the Mods 10 TTS",
  banner: "/atm10-skyblock.webp",
  host: "play.rx-gaming.online",
  port: 25569,
  version: "1.21.1",
  modpackName: "All the Mods 10: To the Sky",
  modpackUrl: "https://www.curseforge.com/minecraft/modpacks/all-the-mods-10-sky",
  summary: "Start with a floating island and build your way into a world of technology, magic and automation.",
} as const;

export const servers = [insanecraft, rlcraft, atm10Tts] as const;

export type ServerListing = (typeof servers)[number];
export function serverAddress(server: ServerListing) {
  return `${server.host}:${server.port}`;
}
