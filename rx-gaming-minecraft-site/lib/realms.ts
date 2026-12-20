import settings from "../store-settings.json";
import { atm10Tts, insanecraft, rlcraft } from "./servers";

export const realms = [
  { ...insanecraft, mode: "anarchy", banner: settings.insanecraftBanner },
  { ...rlcraft, mode: "survival", banner: settings.rlcraftBanner },
  { ...atm10Tts, mode: atm10Tts.id },
] as const;
export function getRealm(slug: string) {
  const normalized = slug.toLowerCase();
  return realms.find(realm => realm.id === normalized || realm.mode === normalized || (normalized === "anarchia" && realm.mode === "anarchy"));
}

