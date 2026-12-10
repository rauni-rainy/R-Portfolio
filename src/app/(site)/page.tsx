import { HeroSection } from "@/features/hero";
import { ShowcaseSection } from "@/features/showcase";
import { DissectorSection } from "@/features/dissector";
import { ProjectsSection } from "@/features/projects";
import { SkillsSection } from "@/features/skills";
import { SystemDesignSection } from "@/features/system-design";
import { BlockchainSection } from "@/features/blockchain";
import { ExperimentsSection } from "@/features/experiments";
import { ManifestoSection } from "@/features/manifesto";
import { ContactSection } from "@/features/contact";

const sectionLinks = [
  { href: "#projects", label: "work" },
  { href: "#dissector", label: "dissect" },
  { href: "#system-design", label: "system design" },
  { href: "#blockchain", label: "blockchain" },
  { href: "#framer-design", label: "framer design" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" }
];

export default function HomePage() {
  return (
    <div className="xl:grid xl:grid-cols-[max-content_minmax(0,1fr)]">
      <nav
        aria-label="Portfolio sections"
        className="border-b border-border/40 px-page py-3 xl:sticky xl:top-0 xl:flex xl:h-[100svh] xl:self-start xl:overflow-y-auto xl:border-b-0 xl:border-r xl:px-6"
      >
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 xl:my-auto xl:flex-col xl:items-start xl:gap-3">
          {sectionLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="block py-2 text-[13px] font-medium tracking-[0.15em] text-foreground/70 transition-colors hover:text-foreground"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <main id="polymorphic-studio" className="min-w-0 overflow-x-clip">
        <HeroSection />
        <ShowcaseSection />
        <SkillsSection />
        <ProjectsSection />
        <DissectorSection />
        <SystemDesignSection />
        <BlockchainSection />
        <ExperimentsSection />
        <ManifestoSection />
        <ContactSection />
      </main>
    </div>
  );
}
