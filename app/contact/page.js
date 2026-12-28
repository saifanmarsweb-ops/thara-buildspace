import "./contact.css";
import Header from "../../components/Header";
import ContactHero from "../../components/contact/ContactHero";
import ContactMainSection from "../../components/contact/ContactMainSection";
import ContactMapSection from "../../components/contact/ContactMapSection";
import ContactFaqSection from "../../components/contact/ContactFaqSection";
import Footer from "../../components/Footer";
import BackToTop from "../../components/BackToTop";

export const metadata = {
  title: "Contact Us — Thara Buildspace",
  description:
    "Get in touch with Thara Buildspace to discuss your residential, commercial, or renovation interior design project."
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="ct-page">
        <ContactHero />
        <ContactMainSection />
        <ContactMapSection />
        <ContactFaqSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
