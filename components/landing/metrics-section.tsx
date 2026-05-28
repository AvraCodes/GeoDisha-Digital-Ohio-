"use client";

import { useEffect, useState, useRef } from "react";

const lifecycle = [
  { stage: "01", name: "Anonymous Visitor", description: "First touch \u2014 no identity, pure behavior observation" },
  { stage: "02", name: "Known Lead", description: "Identity captured \u2014 tracking engagement depth" },
  { stage: "03", name: "Engaged Lead", description: "Active interest \u2014 consuming content, returning" },
  { stage: "04", name: "Sales-Ready Opportunity", description: "Behavior proves intent \u2014 sales activated" },
  { stage: "05", name: "Customer / Lost", description: "Outcome measured \u2014 learnings fed back" },
];

const observations = [
  "What prospects explore",
  "How deeply they engage",
  "Whether intent builds over time",
  "Which actions signal readiness",
];

export function MetricsSection() {
  const [activeStage, setActiveStage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % lifecycle.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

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
    <section ref={sectionRef} className="relative py-24 lg:py-32 border-y border-primary/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-24">
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-8 h-px bg-primary/40" />
              Lead Intelligence
            </span>
            <h2
              className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Nurturing Is Not
              <br />
              <span className="orange-gradient-text">Communication.</span>
              <br />
              It&apos;s Qualification.
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-md">
            GeoDisha treats marketing as a <span className="font-medium text-foreground">pre-sales intelligence system</span>.
            Sales is activated only when behavior proves intent &mdash; not when a form is filled.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Lifecycle */}
          <div className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <h3 className="font-display text-2xl mb-6">A Single, Controlled Lifecycle</h3>
            <p className="text-muted-foreground mb-8">Every prospect moves through one system. No forced jumps. No assumption-based scoring.</p>

            <div className="space-y-1">
              {lifecycle.map((item, index) => (
                <button
                  key={item.stage}
                  type="button"
                  onClick={() => setActiveStage(index)}
                  className={`w-full text-left p-4 border transition-all duration-300 ${
                    activeStage === index
                      ? "border-primary/30 bg-primary/[0.04]"
                      : "border-primary/5 hover:border-primary/15"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 flex items-center justify-center font-mono text-xs transition-all duration-300 ${
                      activeStage === index
                        ? "orange-gradient text-white"
                        : "bg-primary/5 text-muted-foreground"
                    }`}>
                      {item.stage}
                    </span>
                    <div className="flex-1">
                      <div className={`font-medium transition-colors duration-300 ${
                        activeStage === index ? "text-foreground" : "text-muted-foreground"
                      }`}>
                        {item.name}
                      </div>
                      <div className={`text-sm text-muted-foreground overflow-hidden transition-all duration-500 ${
                        activeStage === index ? "max-h-10 opacity-100 mt-1" : "max-h-0 opacity-0"
                      }`}>
                        {item.description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* What we observe */}
          <div className={`transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <h3 className="font-display text-2xl mb-6">What We Observe</h3>
            <p className="text-muted-foreground mb-8">We quietly track behavioral signals to separate curiosity from commitment.</p>

            <div className="space-y-4 mb-12">
              {observations.map((obs, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 p-4 border border-primary/10 transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                  }`}
                  style={{ transitionDelay: `${i * 100 + 300}ms` }}
                >
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-foreground">{obs}</span>
                </div>
              ))}
            </div>

            {/* Key insight */}
            <div className="p-6 border-2 border-primary/20 bg-primary/[0.03]">
              <p className="text-lg font-display text-foreground mb-2">Marketing observes. Data decides.</p>
              <p className="text-lg font-display orange-gradient-text">Sales engages when readiness is real.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
