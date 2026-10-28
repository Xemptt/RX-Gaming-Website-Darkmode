import Image from "next/image";
import poster from "@/public/infinity-skies-testers-wanted.png";
import settings from "@/store-settings.json";

export default function TesterRecruitment({ compact = false }: { compact?: boolean }) {
  return <section id="infinity-skies-testers" aria-labelledby="testers-heading" className="border-4 border-frame bg-surface shadow-[6px_6px_0px_#000] scroll-mt-6">
    <div className="p-5 sm:p-6 space-y-3">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">Testers wanted</p>
      <h2 id="testers-heading" className="text-2xl sm:text-3xl font-black uppercase">Infinity Skies: Story Edition</h2>
      <p className="text-sm leading-relaxed text-muted">Help test, find bugs and shape the future of Infinity Skies. Explore skyblock, technology, magic and more as part of our testing team.</p>
    </div>
    <a href={settings.testerApplicationLink} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline-offset-[-4px]" aria-label="Apply to become an Infinity Skies tester (opens Google Forms in a new tab)">
      <Image
        src={poster}
        alt="Infinity Skies: Story Edition — testers wanted. Floating islands, technology, magic, exploration, bosses, Infinity Stones and the Gauntlet."
        sizes={compact ? "(max-width: 895px) 100vw, 896px" : "(max-width: 1279px) 100vw, 1280px"}
        className="w-full h-auto"
        placeholder="blur"
      />
    </a>
    <div className="p-5 sm:p-6 space-y-5">
      <div className="space-y-3">
        <h3 className="font-bold">How you can help</h3>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted list-disc pl-5">
          <li>Find and report bugs</li>
          <li>Test quests and recipes</li>
          <li>Check performance</li>
          <li>Share feedback and help improve the pack</li>
        </ul>
      </div>
      <div className="flex flex-col sm:items-start gap-3">
        <a href={settings.testerApplicationLink} target="_blank" rel="noopener noreferrer" className="action-button">Apply to become a tester <span aria-hidden="true">↗</span></a>
        <p className="text-xs text-muted">The application opens in Google Forms in a new tab.</p>
      </div>
    </div>
  </section>;
}
