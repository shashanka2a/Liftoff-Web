import { Button } from "./ui/button";
import { Rocket } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#B388EB] flex items-center justify-center">
            <Rocket className="w-4 h-4 text-white" />
          </div>
          <span className="text-gray-900 text-sm sm:text-base">Liftoff</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#work" className="text-gray-600 hover:text-gray-900 transition-colors">
            Work
          </a>
          <a href="#services" className="text-gray-600 hover:text-gray-900 transition-colors">
            Services
          </a>
          <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">
            About
          </a>
          <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">
            Contact
          </a>
        </nav>

        <Button 
          variant="default" 
          size="sm"
          className="bg-gradient-to-r from-[#6C63FF] to-[#B388EB] hover:from-[#5B52EE] hover:to-[#A277DA] shadow-sm shadow-[#6C63FF]/20 sm:text-base"
          asChild
        >
          <a href="https://calendly.com/5ha5hank/availability" target="_blank" rel="noopener noreferrer">
            Get Started
          </a>
        </Button>
      </div>
    </header>
  );
}
