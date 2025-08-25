
import HeroSection from "../components/HeroSection";
import ProblemSection from "../components/ProblemSection";
import ApproachSection from "../components/ApproachSection";
import IndustriesSection from "../components/IndustriesSection";
import TechStackSection from "../components/TechStackSection";
import AICapabilitiesSection from "../components/AICapabilitiesSection";
import ROICalculatorSection from "../components/ROICalculatorSection";
import CaseStudySection from "../components/CaseStudySection";
import PricingSection from "../components/PricingSection";
import FAQSection from "../components/FAQSection";
import TimelineSection from "../components/TimelineSection";
import MetricsSection from "../components/MetricsSection";
import SupportSection from "../components/SupportSection";
import FinalCTASection from "../components/FinalCTASection";


const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProblemSection />
      <section id="approach">
        <ApproachSection />
      </section>
      <IndustriesSection />
      <TechStackSection />
      <AICapabilitiesSection />
      <ROICalculatorSection />
      <CaseStudySection />
      <section id="pricing">
        <PricingSection />
      </section>
      <section id="faq">
        <FAQSection />
      </section>
      <TimelineSection />
      <MetricsSection />
      <SupportSection />
      <section id="contact">
        <FinalCTASection />
      </section>
    </div>
  );
};

export default Index;
