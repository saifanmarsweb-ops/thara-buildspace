import "./expertise.css";
import Header from "../../../components/Header";
import ExpertiseHero from "../../../components/expertise/ExpertiseHero";
import ExpertiseOverviewSection from "../../../components/expertise/ExpertiseOverviewSection";
import ExpertiseScopeSection from "../../../components/expertise/ExpertiseScopeSection";
import ExpertiseDeliverablesSection from "../../../components/expertise/ExpertiseDeliverablesSection";
import ExpertiseStandardsSection from "../../../components/expertise/ExpertiseStandardsSection";
import ExpertiseProcessSection from "../../../components/expertise/ExpertiseProcessSection";
import ExpertiseFaqSection from "../../../components/expertise/ExpertiseFaqSection";
import OtherExpertiseSection from "../../../components/expertise/OtherExpertiseSection";
import Footer from "../../../components/Footer";
import BackToTop from "../../../components/BackToTop";

export const metadata = {
  title:
    "Interior Architecture in Hyderabad (Spatial Planning, GFC & Turnkey) — Thara Buildspace",
  description:
    "Interior architecture services in Hyderabad by Thara Buildspace — spatial zoning, GFC working drawings, RCP lighting plans, MEP coordination, and full turnkey execution.",
  keywords: [
    "interior architecture Hyderabad",
    "spatial planning interior design India",
    "GFC working drawings interior",
    "interior architecture cost per sq ft Hyderabad",
    "turnkey interior architecture",
    "MEP coordination interior design",
    "Thara Buildspace"
  ],
  openGraph: {
    title: "Interior Architecture — Thara Buildspace",
    description:
      "Structuring spaces from the inside out through spatial zoning, GFC detailing, daylight planning, and turnkey execution.",
    type: "website"
  }
};

export default function InteriorArchitecturePage() {
  return (
    <>
      <Header />
      <main className="ex-page">
        <ExpertiseHero />
        <ExpertiseOverviewSection />
        <ExpertiseScopeSection />
        <ExpertiseDeliverablesSection />
        <ExpertiseStandardsSection />
        <ExpertiseProcessSection />
        <ExpertiseFaqSection />
        <OtherExpertiseSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
