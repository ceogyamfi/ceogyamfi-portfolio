import Container from "@/components/ui/Container";
import Hero from "@/components/home/Hero";
import Highlights from "@/components/home/Highlights";
import ExperienceSection from "@/components/home/ExperienceSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import GamesSection from "@/components/home/GamesSection";
import RecognitionSection from "@/components/home/RecognitionSection";
import FilmSection from "@/components/home/FilmSection";
import InvolvementSection from "@/components/home/InvolvementSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import ContactCta from "@/components/home/ContactCta";

export default function HomePage() {
  return (
    <Container>
      <Hero />
      <Highlights />
      <div className="mt-20 sm:mt-24">
        <ExperienceSection />
        <ProjectsSection />
        <GamesSection />
        <RecognitionSection />
        <FilmSection />
        <InvolvementSection />
        <CertificationsSection />
        <ContactCta />
      </div>
    </Container>
  );
}
