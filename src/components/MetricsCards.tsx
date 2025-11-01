"use client";

import { motion } from "motion/react";

const metrics = [
  {
    value: "50+",
    label: "Projects Launched"
  },
  {
    value: "$20M+",
    label: "Raised by Clients"
  },
  {
    value: "98%",
    label: "Satisfaction Rate"
  }
];

export function MetricsCards() {
  return (
    <section className="px-4 sm:px-6 py-8 sm:py-10 lg:py-12 relative overflow-hidden">
      {/* Gradient Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(108, 99, 255, 0.03) 0%, rgba(179, 136, 235, 0.05) 100%)",
        }}
      ></div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#6C63FF]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#B388EB]/5 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto relative">
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 sm:gap-10 md:gap-16 lg:gap-20">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center flex-1"
            >
              {/* Value with gradient */}
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
                className="bg-gradient-to-br from-[#6C63FF] to-[#B388EB] bg-clip-text text-transparent mb-2 text-3xl sm:text-4xl lg:text-5xl"
                style={{
                  lineHeight: "1.2",
                  fontWeight: "700"
                }}
              >
                {metric.value}
              </motion.div>

              {/* Label */}
              <div className="text-gray-600 text-sm sm:text-base">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative separator line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 sm:mt-10 lg:mt-12 h-px w-full bg-gradient-to-r from-transparent via-[#6C63FF]/20 to-transparent"
        ></motion.div>
      </div>
    </section>
  );
}
