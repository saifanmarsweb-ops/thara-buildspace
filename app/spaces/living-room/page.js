import "./space.css";
import Header from "../../../components/Header";
import SpaceHero from "../../../components/spaces/SpaceHero";
import SpaceOverviewSection from "../../../components/spaces/SpaceOverviewSection";
import SpaceGallerySection from "../../../components/spaces/SpaceGallerySection";
import SpaceElementsSection from "../../../components/spaces/SpaceElementsSection";
import SpaceCostGuideSection from "../../../components/spaces/SpaceCostGuideSection";
import SpaceMaterialsSection from "../../../components/spaces/SpaceMaterialsSection";
import SpaceTrendsSection from "../../../components/spaces/SpaceTrendsSection";
import SpaceTurnkeySection from "../../../components/spaces/SpaceTurnkeySection";
import SpacePiecesSection from "../../../components/spaces/SpacePiecesSection";
import SpaceFaqSection from "../../../components/spaces/SpaceFaqSection";
import OtherSpacesSection from "../../../components/spaces/OtherSpacesSection";
import Footer from "../../../components/Footer";
import BackToTop from "../../../components/BackToTop";

export const metadata = {
  title:
    "Living Room Interior Design in Hyderabad (2026 Cost & Turnkey Guide) — Thara Buildspace",
  description:
    "Bespoke living room interior design in Hyderabad by Thara Buildspace. Explore 2026 turnkey costs (₹ 75K–₹ 5L+), BWP/HDHMR materials, layered lighting, Vastu zoning, and curated essentials.",
  keywords: [
    "living room interior design Hyderabad",
    "modern living room interiors India 2026",
    "living room interior cost Hyderabad",
    "turnkey TV unit and false ceiling",
    "BWP plywood HDHMR living room",
    "Vastu living room layout",
    "Thara Buildspace"
  ],
  openGraph: {
    title: "Living Room Interior Design — Thara Buildspace",
    description:
      "Turnkey living room interiors designed for warmth, layered lighting, and lasting materials. Transparent 2026 ₹ cost guide included.",
    type: "website"
  }
};

export default function LivingRoomPage() {
  return (
    <>
      <Header />
      <main className="sp-page">
        <SpaceHero />
        <SpaceOverviewSection />
        <SpaceGallerySection />
        <SpaceElementsSection />
        <SpaceCostGuideSection />
        <SpaceMaterialsSection />
        <SpaceTrendsSection />
        <SpaceTurnkeySection />
        <SpacePiecesSection />
        <SpaceFaqSection />
        <OtherSpacesSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
