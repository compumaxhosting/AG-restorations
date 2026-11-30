import BackToTop from "@/components/BackToTop";
import ContactBar from "@/components/ContactBar";
import FinancingSection from "@/components/FinancingSection";
import Footer from "@/components/Footer";
import FooterTopCTA from "@/components/FooterTopCTA";
import Headerto from "@/components/Navbar/Headerto";
import StickyNavbar from "@/components/StickyNavbar";
import GutterInstallationLindenNj from "@/components/blog/GutterInstallationLindenNj";

export default function Page() {
  return (
    <>
      <Headerto />
      <StickyNavbar />
      <ContactBar />
      <GutterInstallationLindenNj />
      <FinancingSection />
      <FooterTopCTA />
      <Footer />
      <BackToTop />
    </>
  );
}
