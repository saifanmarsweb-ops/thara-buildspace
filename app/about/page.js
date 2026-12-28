import "./about.css";
import Header from "../../components/Header";
import AboutHero from "../../components/about/AboutHero";
import AboutIntroSection from "../../components/about/AboutIntroSection";
import PhilosophySection from "../../components/about/PhilosophySection";
import StoryTimelineSection from "../../components/about/StoryTimelineSection";
import ByTheNumbersSection from "../../components/about/ByTheNumbersSection";
import HowItsMadeSection from "../../components/about/HowItsMadeSection";
import TeamSection from "../../components/about/TeamSection";
import StickyProcessSection from "../../components/about/StickyProcessSection";
import HowWeWorkSection from "../../components/about/HowWeWorkSection";
import Footer from "../../components/Footer";
import BackToTop from "../../components/BackToTop";

export const metadata = {
  title: "About Us — Thara Buildspace",
  description:
    "Meet Thara Buildspace and discover our philosophy, story, team, process, and approach to designing timeless interiors."
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="ab2-page">
        <AboutHero />
        <AboutIntroSection />
        <PhilosophySection />
        <StoryTimelineSection />
        <ByTheNumbersSection />
        <HowItsMadeSection />
        <TeamSection />
        <StickyProcessSection />
        <HowWeWorkSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
