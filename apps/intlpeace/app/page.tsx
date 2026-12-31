import IpdiNavbar from "@/components/IpdiNavbar";
import HeroSection from "@/components/HeroSection";
import InsightsSection from "@/components/InsightsSection";
import MissionSection from "@/components/MissionSection";
import ProgramsSection from "@/components/ProgramsSection";
import LeadershipSection from "@/components/LeadershipSection";
import LettersShowcaseSection from "@/components/LettersShowcaseSection";
import SupportContactSection from "@/components/SupportContactSection";
import IpdiFooter from "@/components/IpdiFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-100">
      <IpdiNavbar />
      <main className="flex-1">
        <HeroSection />
        <InsightsSection />
        <MissionSection />
        <ProgramsSection />
        <LeadershipSection />
        <LettersShowcaseSection />
        <SupportContactSection />
      </main>
      <IpdiFooter />
    </div>
  );
}
