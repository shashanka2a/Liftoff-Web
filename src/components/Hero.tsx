"use client";

import { Button } from "./ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { RocketIllustration } from "./RocketIllustration";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-32 px-4 sm:px-6 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#6C63FF]/10 rounded-full blur-3xl"></div>
      <div className="absolute top-40 right-1/4 w-[600px] h-[600px] bg-[#B388EB]/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
              style={{
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
                fontWeight: "700"
              }}
            >
              <span className="text-gray-900">Design That</span>
              <br />
              <span className="bg-gradient-to-r from-[#6C63FF] to-[#B388EB] bg-clip-text text-transparent">
                Launches Startups.
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-600 mb-10 max-w-lg text-base sm:text-lg"
              style={{
                lineHeight: "1.7"
              }}
            >
              Transform bold ideas into production-ready products. Fast turnarounds, pixel-perfect execution.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-[#6C63FF] to-[#B388EB] hover:from-[#5B52EE] hover:to-[#A277DA] gap-2 shadow-lg shadow-[#6C63FF]/20"
              >
                See Our Work
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-gray-300 hover:border-[#6C63FF] hover:text-[#6C63FF] gap-2 transition-colors"
                style={{ color: "black" }}
                asChild
              >
                <a href="https://calendly.com/5ha5hank/availability" target="_blank" rel="noopener noreferrer">
                  <Calendar className="w-4 h-4" />
                  Book a Discovery Call
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Rocket Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] hidden lg:block"
          >
            <RocketIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
