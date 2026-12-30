import Header from "../components/Header";
import Banner from "../components/Banner";
import AboutSection from "../components/AboutSection";
import OurServicesSection from "../components/OurServicesSection";
import ProcessSection from "../components/ProcessSection";
import WhatWeDoSection from "../components/WhatWeDoSection";
import BrowseBySpaceSection from "../components/BrowseBySpaceSection";
import ExpertiseSection from "../components/ExpertiseSection";
import CraftsmanshipSection from "../components/CraftsmanshipSection";
import FeaturedProductsSection from "../components/FeaturedProductsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import HomeContactSection from "../components/HomeContactSection";
import StoriesSection from "../components/StoriesSection";
import HomeFaqSection from "../components/HomeFaqSection";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Antra index-3: Hero, About, Our Services, Process & What We Do */}
        <Banner />
        <AboutSection />
        <OurServicesSection />
        <ProcessSection />
        <WhatWeDoSection />

        {/* Choroo: Browse by Space */}
        <BrowseBySpaceSection />

        {/* Struxora: Our Expertise + Craftsmanship (Middle centerpiece) */}
        <ExpertiseSection />
        <CraftsmanshipSection />
        <HomeContactSection />
        {/* Choroo: 03 — Featured Products (3-column) + Testimonials + Stories & Inspiration */}
        {/* <FeaturedProductsSection /> */}
        <TestimonialsSection />
        {/* <StoriesSection /> */}
        <HomeFaqSection />
      </main>

      {/* Struxora: Let's Create Something Extraordinary. + Footer */}
      <Footer />
      <BackToTop />
    </>
  );
}
