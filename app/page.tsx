import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Trust } from "./components/Trust";
import { DomoticaPossibilities } from "./components/DomoticaPossibilities";
import { QuickEstimator } from "./components/QuickEstimator";
import { BeforeAfterSection } from "./components/BeforeAfterSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProcessSection } from "./components/ProcessSection";
import { CaseStudies } from "./components/CaseStudies";
import { FAQ } from "./components/FAQ";
import { ContactCTA } from "./components/ContactCTA";
import { Footer } from "./components/CTAFooter";
import { WhatsAppButton } from "./components/WhatsAppButton";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <Hero />
        <Trust />
        <DomoticaPossibilities />
        <QuickEstimator />
        <BeforeAfterSection />
        <ServicesSection />
        <ProcessSection />
        <CaseStudies />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
