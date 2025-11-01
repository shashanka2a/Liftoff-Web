import { Twitter, Linkedin, Instagram, Mail, Rocket } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-10 sm:py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#B388EB] flex items-center justify-center">
                <Rocket className="w-4 h-4 text-white" />
              </div>
              <span className="text-gray-900">Liftoff</span>
            </div>
            <p className="text-gray-600">
              Design that launches startups into success.
            </p>
          </div>

          <div>
            <h3 className="text-gray-900 mb-4">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Brand Design</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Product Design</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Design Systems</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Strategy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">About</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Work</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 mb-4">Connect</h3>
            <div className="flex gap-3 mb-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#6C63FF] hover:border-[#6C63FF]/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#6C63FF] hover:border-[#6C63FF]/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#6C63FF] hover:border-[#6C63FF]/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <a href="mailto:hello@liftoff.design" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Mail className="w-4 h-4" />
              hello@liftoff.design
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm sm:text-base">© 2025 Liftoff. All rights reserved.</p>
          <div className="flex gap-4 sm:gap-6 text-sm sm:text-base">
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
