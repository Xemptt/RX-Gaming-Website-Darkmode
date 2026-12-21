import Image from "next/image";
import poster from "@/public/infinity-skies-testers-wanted.png";
import settings from "@/store-settings.json";

export default function TesterRecruitment() {
  return <section id="infinity-skies-testers" aria-labelledby="testers-heading" className="panel grid lg:grid-cols-[1fr_42%] items-center gap-5 sm:gap-6 scroll-mt-6">
    <div className="space-y-3">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">Testers wanted</p>
      <h2 id="testers-heading" className="text-xl sm:text-2xl font-bold">Infinity Skies: Story Edition</h2>
      <p className="leading-relaxed text-muted">Help test, find bugs and shape the future of Infinity Skies. Explore skyblock, technology, magic and more as part of our testing team.</p>
    </div>
    <a href={settings.testerApplicationLink} target="_blank" rel="noopener noreferrer" className="block w-full max-w-[464px] mx-auto lg:col-start-2 lg:row-start-1 lg:row-span-2" aria-label="Apply to become an Infinity Skies tester (opens Google Forms in a new tab)">
      <Image
        src={poster}
        alt="Infinity Skies: Story Edition — testers wanted. Floating islands, technology, magic, exploration, bosses, Infinity Stones and the Gauntlet."
        sizes="(max-width: 511px) calc(100vw - 80px), 464px"
        className="w-full h-auto"
        placeholder="blur"
      />
    </a>
    <div className="space-y-5">
      <div className="space-y-3">
        <h3 className="font-bold">How you can help</h3>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted list-disc pl-5">
          <li>Find and report bugs</li>
          <li>Test quests and recipes</li>
          <li>Check performance</li>
          <li>Share feedback on the pack</li>
        </ul>
      </div>
      <div className="flex flex-col sm:items-start gap-3">
        <a href={settings.testerApplicationLink} target="_blank" rel="noopener noreferrer" className="action-button">Apply to become a tester <span aria-hidden="true">↗</span></a>
        <p className="text-xs text-muted">The application opens in Google Forms in a new tab.</p>
      </div>
    </div>
  </section>;
}
