"use client";

import { useEffect, useState, useRef } from "react";

const services = [
  {
    category: "Intelligence & Strategy",
    items: [
      "Market and demand intelligence reports",
      "Competitive and perception benchmarking",
      "Funnel and lifecycle diagnostics",
    ],
  },
  {
    category: "Branding & Reputation",
    items: [
      "Brand positioning and messaging systems",
      "Leadership and institutional visibility",
      "Content and social ecosystems",
    ],
  },
  {
    category: "Growth & Demand Generation",
    items: [
      "Paid media strategy and execution",
      "Landing pages and microsites",
      "Lead nurturing and automation journeys",
    ],
  },
  {
    category: "Conversion & Sales Enablement",
    items: [
      "CRM integration (Zoho, HubSpot, Salesforce)",
      "Funnel reporting and optimization",
      "Sales and counselor dashboards",
    ],
  },
];

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % services.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-8 h-px bg-primary/40" />
              What We Do
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              What We Do
              <br />
              <span className="text-muted-foreground">(And Where It Fits)</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              We don&apos;t replace tools. We make them intelligent. Every service connects back to
              a single goal: turning data into decisions, and decisions into outcomes.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl lg:text-5xl font-display orange-gradient-text mb-2">4</div>
                <div className="text-sm text-muted-foreground">Service layers</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display orange-gradient-text mb-2">12+</div>
                <div className="text-sm text-muted-foreground">Core capabilities</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display orange-gradient-text mb-2">1</div>
                <div className="text-sm text-muted-foreground">Unified system</div>
              </div>
            </div>
          </div>

          {/* Right: Services list */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="border border-primary/10">
              {/* Header */}
              <div className="px-6 py-4 border-b border-primary/10 flex items-center justify-between">
                <span className="text-sm font-mono text-muted-foreground">Service Capabilities</span>
                <span className="flex items-center gap-2 text-xs font-mono text-primary">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Full-stack growth
                </span>
              </div>

              {/* Services */}
              <div>
                {services.map((service, index) => (
                  <button
                    key={service.category}
                    type="button"
                    onClick={() => setActiveService(index)}
                    className={`w-full text-left px-6 py-5 border-b border-primary/5 last:border-b-0 transition-all duration-300 ${
                      activeService === index ? "bg-primary/[0.04]" : "hover:bg-primary/[0.02]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                            activeService === index ? "bg-primary" : "bg-primary/20"
                          }`}
                        />
                        <span className="font-medium">{service.category}</span>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className={`overflow-hidden transition-all duration-500 ${
                      activeService === index ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
                    }`}>
                      <ul className="pl-5 space-y-1">
                        {service.items.map((item) => (
                          <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">&bull;</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
