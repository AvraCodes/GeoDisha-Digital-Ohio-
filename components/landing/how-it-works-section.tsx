"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "I",
    title: "Intelligence & Diagnostics",
    description: "We decode demand, perception, competition, and conversion behavior to answer one foundational question: Where should you invest, how much, and why?",
    detail: "Data \u2192 Intelligence",
  },
  {
    number: "II",
    title: "Strategy & Roadmap",
    description: "Clear positioning aligned to actual demand. Leadership visibility. Proof-driven storytelling. Media, content, and search alignment.",
    detail: "Intelligence \u2192 Strategy",
  },
  {
    number: "III",
    title: "Phased Execution",
    description: "Performance marketing, funnel design, automation across email, WhatsApp, webinars, and content. Conversion optimization at every stage.",
    detail: "Strategy \u2192 Execution",
  },
  {
    number: "IV",
    title: "Continuous Optimization",
    description: "Ongoing reporting, optimization, and intelligence refinement. Each cycle makes the next one smarter.",
    detail: "Execution \u2192 Outcomes",
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-foreground text-background overflow-hidden"
    >
      {/* Diagonal lines pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 40px,
            oklch(0.65 0.19 52) 40px,
            oklch(0.65 0.19 52) 41px
          )`
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-background/50 mb-6">
            <span className="w-8 h-px bg-background/30" />
            Our Engagement Process
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            We Don&apos;t Start With Campaigns.
            <br />
            <span className="text-[oklch(0.75_0.16_55)]">We Start With Intelligence.</span>
          </h2>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Steps */}
          <div className="space-y-0">
            {steps.map((step, index) => (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`w-full text-left py-8 border-b border-background/10 transition-all duration-500 group ${
                  activeStep === index ? "opacity-100" : "opacity-40 hover:opacity-70"
                }`}
              >
                <div className="flex items-start gap-6">
                  <span className="font-display text-3xl text-[oklch(0.75_0.16_55)]/40">{step.number}</span>
                  <div className="flex-1">
                    <h3 className="text-2xl lg:text-3xl font-display mb-3 group-hover:translate-x-2 transition-transform duration-300">
                      {step.title}
                    </h3>
                    <p className="text-background/60 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Progress indicator */}
                    {activeStep === index && (
                      <div className="mt-4 h-px bg-background/20 overflow-hidden">
                        <div
                          className="h-full bg-[oklch(0.75_0.16_55)] w-0"
                          style={{
                            animation: 'progress 5s linear forwards'
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Visual flow display */}
          <div className="lg:sticky lg:top-32 self-start">
            <div className="border border-background/10 overflow-hidden">
              {/* Window header */}
              <div className="px-6 py-4 border-b border-background/10 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[oklch(0.75_0.16_55)]/40" />
                  <div className="w-3 h-3 rounded-full bg-background/20" />
                  <div className="w-3 h-3 rounded-full bg-background/20" />
                </div>
                <span className="text-xs font-mono text-background/40">engagement-flow</span>
              </div>

              {/* Visual flow */}
              <div className="p-8 min-h-[320px] flex flex-col justify-center">
                {/* Flow diagram */}
                <div className="space-y-6">
                  {["Data", "Intelligence", "Strategy", "Execution", "Outcomes"].map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-4 transition-all duration-500 ${
                        i <= activeStep ? "opacity-100" : "opacity-30"
                      }`}
                    >
                      <div className={`w-10 h-10 flex items-center justify-center border ${
                        i <= activeStep ? "border-[oklch(0.75_0.16_55)] bg-[oklch(0.75_0.16_55)]/10" : "border-background/20"
                      } transition-all duration-500`}>
                        <span className="font-mono text-sm">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <span className={`text-xl font-display ${
                        i === activeStep ? "text-[oklch(0.75_0.16_55)]" : ""
                      } transition-colors duration-500`}>
                        {item}
                      </span>
                      {i < 4 && (
                        <span className={`text-background/30 ml-2 ${i <= activeStep ? "text-[oklch(0.75_0.16_55)]/60" : ""}`}>&rarr;</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-background/10">
                  <p className="text-sm text-background/40 font-mono">{steps[activeStep].detail}</p>
                  <p className="text-sm text-background/60 mt-2">This is not a process slide. It is how every engagement is structured.</p>
                </div>
              </div>

              {/* Status */}
              <div className="px-6 py-4 border-t border-background/10 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[oklch(0.75_0.16_55)] animate-pulse" />
                <span className="text-xs font-mono text-background/40">No blind spends. No random execution.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
