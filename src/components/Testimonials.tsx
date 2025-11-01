"use client";

import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    company: "TechFlow",
    companyLogo: (
      <svg viewBox="0 0 120 40" fill="currentColor" className="h-8">
        <text x="10" y="28" className="font-bold" style={{ fontSize: "24px" }}>TechFlow</text>
      </svg>
    ),
    quote: "If you work with another design agency, you probably won't get the same level of precision that Liftoff provides. We'd get immediate responses to technical questions we posted in Slack.",
    author: "Sarah Chen",
    role: "Senior Product Manager",
    avatar: "https://images.unsplash.com/photo-1581065178026-390bc4e78dad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxOTc2MDMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    borderColor: "#6C63FF"
  },
  {
    company: "DataSync",
    companyLogo: (
      <svg viewBox="0 0 120 40" fill="currentColor" className="h-8">
        <text x="10" y="28" className="font-bold" style={{ fontSize: "24px" }}>DataSync</text>
      </svg>
    ),
    quote: "Liftoff transformed our entire product experience. The attention to detail and speed of iteration was unlike anything we've experienced. Our conversion rates increased 300% within the first month.",
    author: "Marcus Rodriguez",
    role: "Co-Founder & CEO",
    avatar: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTkxNTQ2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    borderColor: "#F97316"
  },
  {
    company: "CloudNest",
    companyLogo: (
      <svg viewBox="0 0 120 40" fill="currentColor" className="h-8">
        <text x="10" y="28" className="font-bold" style={{ fontSize: "24px" }}>CloudNest</text>
      </svg>
    ),
    quote: "Working with Liftoff felt like having an extended in-house design team. They understood our vision immediately and delivered pixel-perfect designs that our developers could implement with zero back-and-forth.",
    author: "Emily Park",
    role: "Chief Product Officer",
    avatar: "https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxOTkyMTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    borderColor: "#B388EB"
  }
];

const companies = [
  { name: "TechFlow", active: 0 },
  { name: "DataSync", active: 1 },
  { name: "CloudNest", active: 2 },
  { name: "Stripe", active: null },
  { name: "Vercel", active: null }
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTestimonial = testimonials[activeIndex];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto">
        {/* Testimonial Card */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-white rounded-2xl shadow-xl overflow-hidden mb-12"
        >
          {/* Colored top border */}
          <div 
            className="h-1 w-full"
            style={{ backgroundColor: currentTestimonial.borderColor }}
          ></div>

          {/* Decorative side borders (like in the image) */}
          <div 
            className="absolute left-0 top-0 w-1 h-32 bg-gradient-to-b from-orange-500 to-transparent opacity-70"
          ></div>
          <div 
            className="absolute right-0 top-0 w-1 h-32 bg-gradient-to-b from-purple-500 to-transparent opacity-70"
          ></div>

          <div className="p-6 sm:p-8 lg:p-12">
            {/* Label */}
            <div className="text-center mb-8">
              <span className="text-xs tracking-wider text-gray-400 uppercase">
                Client Success Story
              </span>
            </div>

            {/* Company Logo */}
            <div className="flex justify-center mb-8 text-gray-800">
              {currentTestimonial.companyLogo}
            </div>

            {/* Quote */}
            <blockquote className="text-center mb-8 sm:mb-10 lg:mb-12">
              <p className="text-gray-800 max-w-3xl mx-auto leading-relaxed text-base sm:text-lg">
                "{currentTestimonial.quote}"
              </p>
            </blockquote>

            {/* Author & Read More */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <ImageWithFallback
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-gray-900">{currentTestimonial.author}</div>
                  <div className="text-gray-500 text-sm">{currentTestimonial.role}</div>
                </div>
              </div>

              <button className="flex items-center gap-1 text-[#6C63FF] hover:text-[#B388EB] transition-colors group">
                <span className="text-sm">Read more</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Company Logos Navigation */}
        <div className="flex items-center justify-center gap-12 flex-wrap">
          {companies.map((company, index) => {
            const isActive = company.active === activeIndex;
            const isClickable = company.active !== null;
            
            return (
              <button
                key={index}
                onClick={() => {
                  if (isClickable) {
                    setActiveIndex(company.active);
                  }
                }}
                disabled={!isClickable}
                className={`transition-all duration-300 ${
                  isClickable ? 'cursor-pointer' : 'cursor-default'
                } ${
                  isActive 
                    ? 'opacity-100 scale-110' 
                    : isClickable 
                      ? 'opacity-40 hover:opacity-70' 
                      : 'opacity-20'
                }`}
              >
                <div className={`relative ${isActive ? 'after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-[#6C63FF] after:to-[#B388EB] after:rounded-full' : ''}`}>
                  <svg viewBox="0 0 100 32" fill="currentColor" className="h-6 text-gray-600">
                    <text x="0" y="20" className="font-semibold" style={{ fontSize: "18px" }}>
                      {company.name}
                    </text>
                  </svg>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex 
                  ? 'w-8 bg-gradient-to-r from-[#6C63FF] to-[#B388EB]' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
