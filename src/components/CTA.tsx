import { Button } from "./ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function CTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF] to-[#B388EB]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto text-center relative">
        <p className="text-white/70 mb-3" style={{ fontSize: "0.875rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Get Started
        </p>
        <h2 className="text-white mb-6 text-2xl sm:text-3xl lg:text-4xl" style={{ fontWeight: "700" }}>
          Ready to Launch Your Vision?
        </h2>
        <p className="text-white/80 mb-10 max-w-2xl mx-auto">
          Let's discuss how we can transform your idea into a product that users love and investors notice.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-white text-[#6C63FF] hover:bg-gray-50 gap-2"
          >
            See Our Work
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-white/30 hover:bg-white/10 gap-2"
            style={{ color: "black", backgroundColor: "white" }}
            asChild
          >
            <a href="https://calendly.com/5ha5hank/availability" target="_blank" rel="noopener noreferrer">
              <Calendar className="w-4 h-4" />
              Book a Discovery Call
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
