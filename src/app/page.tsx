import { AiEngineeringSection } from "@/components/AiEngineeringSection";
import { ContactSection } from "@/components/ContactSection";
import { DigitalTwinTerminal } from "@/components/DigitalTwinTerminal";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { SkillsSection } from "@/components/SkillsSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { hasResumePdf } from "@/lib/site-assets";

export default function Home() {
  const hasResume = hasResumePdf();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Header hasResume={hasResume} />
      <main id="main-content" className="flex-1">
        <Hero hasResume={hasResume} />
        <SelectedWork />
        <AiEngineeringSection />
        <WorkflowSection />
        <SkillsSection />
        <ExperienceSection />
        <DigitalTwinTerminal />
        <ContactSection hasResume={hasResume} />
      </main>
      <Footer />
    </div>
  );
}
