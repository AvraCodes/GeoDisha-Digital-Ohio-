"use client";

import { useState, useEffect, useRef } from "react";

const engagementSteps = [
  {
    label: "Phase 1",
    title: "Intelligence & Diagnostics",
    items: [
      "Market and demand signal analysis",
      "Competitive positioning assessment",
      "Conversion behavior mapping",
      "Perception and credibility audit",
    ],
    duration: "30 days",
  },
  {
    label: "Phase 2",
    title: "Strategy & Roadmap",
    items: [
      "Data-backed investment recommendations",
      "Channel and budget allocation plan",
      "Content and narrative strategy",
      "Phased execution roadmap",
    ],
    duration: "Presentation",
  },
  {
    label: "Phase 3",
    title: "Phased Execution",
    items: [
      "Branding and positioning rollout",
      "Performance campaign launch",
      "Automation and nurture sequences",
      "CRM integration and dashboards",
    ],
    duration: "Ongoing",
  },
  {
    label: "Phase 4",
    title: "Optimization & Reporting",
    items: [
      "Monthly performance insights",
      "Conversion funnel optimization",
      "Continuous intelligence refinement",
      "ROI tracking and attribution",
    ],
    duration: "Monthly",
  },
];

export function DevelopersSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-8 h-px bg-primary/40" />
              How We Start
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              How Engagement
              <br />
              <span className="orange-gradient-text">Typically Begins.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Every engagement follows a structured, intelligence-led approach.
              No blind spends. No random execution.
            </p>

            {/* Key differentiators */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { title: "Data-first approach", description: "Every decision backed by evidence." },
                { title: "Industry-agnostic", description: "Buyer behavior follows patterns." },
                { title: "Full-stack execution", description: "From intelligence to conversion." },
                { title: "Continuous learning", description: "Each cycle improves the next." },
              ].map((feature, index) => (
                <div
                  key={feature.title}
                  className={`transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 50 + 200}ms` }}
                >
                  <h3 className="font-medium mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Engagement phases */}
          <div
            className={`lg:sticky lg:top-32 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="border border-primary/10">
              {/* Tabs */}
              <div className="flex items-center border-b border-primary/10">
                {engagementSteps.map((step, idx) => (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`px-5 py-4 text-sm font-mono transition-colors relative ${
                      activeTab === idx
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {step.label}
                    {activeTab === idx && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 orange-gradient" />
                    )}
                  </button>
                ))}
              </div>

              {/* Phase content */}
              <div className="p-8 min-h-[280px]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-display">{engagementSteps[activeTab].title}</h3>
                  <span className="text-xs font-mono text-primary px-3 py-1 border border-primary/20 bg-primary/[0.03]">
                    {engagementSteps[activeTab].duration}
                  </span>
                </div>

                <ul className="space-y-4">
                  {engagementSteps[activeTab].items.map((item, i) => (
                    <li
                      key={`${activeTab}-${i}`}
                      className="flex items-start gap-3 text-muted-foreground"
                      style={{
                        animation: `fadeSlideIn 0.4s ease forwards`,
                        animationDelay: `${i * 80}ms`,
                        opacity: 0,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom note */}
              <div className="px-8 py-4 border-t border-primary/10 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-mono text-muted-foreground">Structured for predictable outcomes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateX(-8px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
