import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import ProductNarrativeSection from "@/components/ProductNarrativeSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import DemoSection from "@/components/DemoSection";
import FAQSection from "@/components/FAQSection";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { absoluteUrl } from "@/config/product";
import { homepageSchema } from "@/lib/seo";
import { homepageFaqs } from "@/content/homepageFaqs";

const Index = () => (
  <div className="min-h-screen bg-background">
    <SeoHead
      title="Repairora | Windows PC Diagnostics & Maintenance"
      description="Inspect Windows PC health, disk usage, duplicate files and startup apps. Buy Repairora on Gumroad for $39.99 USD once. License keys are emailed manually."
      canonical={absoluteUrl()}
      schema={homepageSchema(homepageFaqs)}
    />
    <Navbar />
    <main>
      <HeroSection />
      <ProblemSection />
      <ProductNarrativeSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DemoSection />
      <FAQSection />
      <PricingSection />
    </main>
    <Footer />
  </div>
);
export default Index;
