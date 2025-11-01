"use client";

import { motion } from "motion/react";
import { Search, Pencil, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "We dive deep into your vision, target users, and market to build a strategic foundation.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description: "Our team crafts intuitive, pixel-perfect interfaces that balance beauty with usability.",
    icon: Pencil,
  },
  {
    number: "03",
    title: "Deliver",
    description: "We ship production-ready designs with documentation and support for seamless handoff.",
    icon: Rocket,
  },
];

export function ProcessSteps() {
  return (
    <section 
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0E1116 0%, #1C1F24 100%)",
      }}
    >
      {/* Enhanced background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#6C63FF]/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#B388EB]/20 rounded-full blur-[100px]"></div>
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      ></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20 lg:mb-24"
        >
          <p className="text-[#B388EB] mb-3" style={{ fontSize: "0.875rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Our Process
          </p>
          
          <h2 className="text-white mb-4 max-w-3xl mx-auto text-2xl sm:text-3xl lg:text-4xl" style={{ fontWeight: "700" }}>
            We Launch Fast. We Design for Impact
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From concept to launch in weeks, not months. Our proven process delivers exceptional results.
          </p>
        </motion.div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-[2px]">
            <div className="max-w-5xl mx-auto h-full">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="h-full bg-gradient-to-r from-[#6C63FF]/40 via-[#8E7DFF]/40 to-[#B388EB]/40"
                style={{ transformOrigin: "left" }}
              ></motion.div>
            </div>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="relative group"
              >
                {/* Card Container */}
                <div className="relative">
                  {/* Number Circle with Enhanced Design */}
                  <div className="flex justify-center mb-8">
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="relative"
                    >
                      {/* Outer glow ring */}
                      <div 
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#B388EB] opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-500"
                        style={{ transform: 'scale(1.2)' }}
                      ></div>
                      
                      {/* Main circle */}
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#B388EB] p-[2px]">
                        <div className="w-full h-full rounded-full bg-[#1C1F24] flex items-center justify-center">
                          <span 
                            className="bg-gradient-to-br from-[#6C63FF] to-[#B388EB] bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-4xl"
                            style={{ fontWeight: "700" }}
                          >
                            {step.number}
                          </span>
                        </div>
                      </div>

                      {/* Icon Badge - Enhanced */}
                      <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.4, type: "spring" }}
                        className="absolute -bottom-2 -right-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#B388EB] flex items-center justify-center shadow-lg"
                      >
                        <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="text-center px-4">
                    <h3 className="text-white mb-4 group-hover:text-[#B388EB] transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Hover accent line */}
                  <motion.div 
                    className="mt-8 mx-auto h-1 bg-gradient-to-r from-[#6C63FF] to-[#B388EB] rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: "60px" }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Section - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-24"
        >
          <div className="inline-flex flex-col items-center gap-6">
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#6C63FF]/10 to-[#B388EB]/10 border border-[#6C63FF]/30 backdrop-blur-sm">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-400 animate-ping"></div>
              </div>
              <span className="text-gray-200">Available for new projects</span>
            </div>
            
            <p className="text-gray-500 max-w-md">
              Join 50+ companies who've launched faster with our design expertise
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
