"use client";

import { useEffect, useState, useRef } from "react";
import { Building2, Heart, GraduationCap, Users } from "lucide-react";

const builtFor = [
  {
    icon: GraduationCap,
    title: "Universities & Institutions",
    description: "Complex organizations with multi-stakeholder decision processes and long enrollment cycles.",
  },
  {
    icon: Heart,
    title: "Healthcare & Professional Services",
    description: "Trust-led businesses where credibility and expertise drive buying decisions.",
  },
  {
    icon: Building2,
    title: "Enterprise & Complex Organizations",
    description: "Teams focused on long-term brand equity and high-quality conversion outcomes.",
  },
  {
    icon: Users,
    title: "Growth-Focused Teams",
    description: "Organizations that value analytics-first thinking over vanity metrics and quick fixes.",
  },
];

const whyUs = [
  "Analytics-first, not campaign-first",
  "Deep understanding of complex buying journeys",
  "Experience across branding, demand, and conversion",
  "Outcome thinking \u2014 not vanity metrics",
];

export function SecuritySection() {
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
    <section id="why-us" ref={sectionRef} className="relative py-24 lg:py-32 bg-primary/[0.02] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-8 h-px bg-primary/40" />
              Who We Work With
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Built for
              <br />
              <span className="orange-gradient-text">complex growth.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              This clarity protects outcomes &mdash; for both sides.
              We are not for organizations chasing cheap leads or short-term spikes.
            </p>

            {/* Why clients choose GeoDisha */}
            <h3 className="font-display text-xl mb-4">Why Clients Choose GeoDisha</h3>
            <div className="flex flex-wrap gap-3">
              {whyUs.map((reason, index) => (
                <span
                  key={reason}
                  className={`px-4 py-2 border border-primary/15 text-sm font-mono hover:border-primary/40 hover:bg-primary/[0.03] transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 50 + 200}ms` }}
                >
                  {reason}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Built For */}
          <div className="grid gap-6">
            {builtFor.map((item, index) => (
              <div
                key={item.title}
                className={`p-6 border border-primary/10 hover:border-primary/25 transition-all duration-500 group ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center border border-primary/15 group-hover:orange-gradient group-hover:text-white group-hover:border-transparent transition-colors duration-300">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1 group-hover:translate-x-1 transition-transform duration-300">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
