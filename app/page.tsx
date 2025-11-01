import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MetricsCards } from "@/components/MetricsCards";
import { Portfolio } from "@/components/Portfolio";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <MetricsCards />
      <WorkShowcase />
      <Portfolio />
      <ProcessSteps />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

