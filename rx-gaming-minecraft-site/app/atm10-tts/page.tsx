import type { Metadata } from "next";
import ServerProfile from "@/component/server-profile";
import ServerCounter from "@/component/servercounter";
import { atm10Tts } from "@/lib/servers";
import settings from "@/store-settings.json";

export const metadata: Metadata = {
  title: "All the Mods 10: To the Sky",
  description: "Join RX-Gaming's All the Mods 10 TTS server. Find the server address, modpack download and connection details for our modded skyblock world.",
};

const featuredMods = [
  "Create (Mechanical automation)",
  "Mekanism (Machines and ore processing)",
  "Applied Energistics 2 (Storage and autocrafting)",
  "Mystical Agriculture (Grow resources from crops)",
  "Productive Bees (Resource production)",
  "Ars Nouveau (Custom spells)",
  "Industrial Foregoing (Automated farming and processing)",
];

export default function Atm10TtsPage() {
  return <ServerProfile
    server={atm10Tts}
    name="ATM10 TTS"
    modpackUrl={atm10Tts.modpackUrl}
    mods={featuredMods}
    bannedItems={settings.atm10TtsBannedItems}
  >
    <p><strong className="text-foreground">{atm10Tts.modpackName}</strong> is a skyblock modpack for Minecraft Java {atm10Tts.version} on NeoForge. {atm10Tts.summary}</p>
    <p>Install the <strong>To the Sky</strong> edition from CurseForge. Check <a href={settings.discordLink} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-accent">our Discord</a> for the server’s pack version, then paste the address into Multiplayer → Add Server.</p>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <ServerCounter serverId={atm10Tts.id} serverName={atm10Tts.name} />
      <span className="text-xs">Status may be cached for up to five minutes.</span>
    </div>
  </ServerProfile>;
}
