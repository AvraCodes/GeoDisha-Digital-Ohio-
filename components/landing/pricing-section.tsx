"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight, Check } from "lucide-react";

const plans = [
  {
    name: "Intelligence",
    description: "For organizations needing clarity before action",
    features: [
      "Market and demand intelligence report",
      "Competitive perception benchmarking",
      "Funnel and lifecycle diagnostics",
      "Investment recommendation",
      "30-day delivery",
    ],
    cta: "Request Intelligence Preview",
    popular: false,
  },
  {
    name: "Growth System",
    description: "Full intelligence-to-execution partnership",
    features: [
      "Everything in Intelligence",
      "Brand positioning and messaging",
      "Performance marketing execution",
      "Lead nurturing and automation",
      "CRM integration and dashboards",
      "Monthly optimization and reporting",
      "Dedicated account team",
    ],
    cta: "Schedule a Conversation",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For multi-brand or multi-location organizations",
    features: [
      "Everything in Growth System",
      "Multi-brand strategy",
      "Custom dashboards and reporting",
      "Leadership visibility programs",
      "Dedicated strategy consultant",
      "Priority support",
      "Custom SLA",
      "Quarterly business reviews",
    ],
    cta: "Contact Us",
    popular: false,
  },
];

export function PricingSection() {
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
    <section id="contact" ref={sectionRef} className="relative py-32 lg:py-40 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-xs tracking-widest text-primary uppercase block mb-6">
            Engagement Models
          </span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground mb-6">
            Choose your
            <br />
            <span className="text-stroke-orange">engagement.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl">
            Every engagement starts with intelligence. Scale execution as confidence grows.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-px bg-primary/10">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`relative p-8 lg:p-12 bg-background transition-all duration-700 ${
                plan.popular ? "md:-my-4 md:py-12 lg:py-16 border-2 border-primary" : ""
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-8 px-3 py-1 orange-gradient text-white text-xs font-mono uppercase tracking-widest">
                  Recommended
                </span>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <span className="font-mono text-xs text-primary">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-3xl text-foreground mt-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </div>

              {/* Custom/consultative pricing */}
              <div className="mb-8 pb-8 border-b border-primary/10">
                <span className="font-display text-4xl text-foreground">Custom</span>
                <span className="text-muted-foreground ml-2">/ tailored</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-4 flex items-center justify-center gap-2 text-sm font-medium transition-all group rounded-full ${
                  plan.popular
                    ? "orange-gradient text-white hover:opacity-90"
                    : "border border-primary/20 text-foreground hover:border-primary hover:bg-primary/5"
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="mt-12 text-center text-sm text-muted-foreground">
          All engagements begin with an intelligence phase. No blind spends. No random execution.
        </p>
      </div>
    </section>
  );
}
