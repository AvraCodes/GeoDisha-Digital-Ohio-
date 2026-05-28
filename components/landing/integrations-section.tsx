"use client";

import { useEffect, useState, useRef } from "react";

const channels = [
  { name: "Website", role: "Primary intent and qualification layer" },
  { name: "Content", role: "Answers sales questions in advance" },
  { name: "SEO", role: "Long-cycle education and informed demand" },
  { name: "Paid Media", role: "Accelerates proven intent" },
  { name: "Automation", role: "Signal collection \u2014 not noise" },
  { name: "Social", role: "Brand visibility and engagement" },
  { name: "Email", role: "Nurture and qualification sequences" },
  { name: "WhatsApp", role: "Direct prospect communication" },
  { name: "CRM", role: "Decision intelligence layer" },
  { name: "Analytics", role: "Measurement and optimization" },
  { name: "Webinars", role: "High-intent engagement touchpoint" },
  { name: "PR & Media", role: "Reputation and credibility building" },
];

export function IntegrationsSection() {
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
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 lg:mb-24 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
            <span className="w-8 h-px bg-primary/40" />
            Channel Strategy
            <span className="w-8 h-px bg-primary/40" />
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            Purpose-Driven
            <br />
            <span className="orange-gradient-text">Channel Strategy.</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Each channel has a clear role. No channel is scaled without evidence.
          </p>
        </div>

      </div>

      {/* Full-width marquees outside container */}
      <div className="w-full mb-6">
        <div className="flex gap-6 marquee">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-6 shrink-0">
              {channels.map((channel) => (
                <div
                  key={`${channel.name}-${setIndex}`}
                  className="shrink-0 px-8 py-6 border border-primary/10 hover:border-primary/30 hover:bg-primary/[0.03] transition-all duration-300 group"
                >
                  <div className="text-lg font-medium group-hover:translate-x-1 transition-transform group-hover:text-primary">
                    {channel.name}
                  </div>
                  <div className="text-sm text-muted-foreground">{channel.role}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Reverse marquee */}
      <div className="w-full">
        <div className="flex gap-6 marquee-reverse">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-6 shrink-0">
              {[...channels].reverse().map((channel) => (
                <div
                  key={`${channel.name}-reverse-${setIndex}`}
                  className="shrink-0 px-8 py-6 border border-primary/10 hover:border-primary/30 hover:bg-primary/[0.03] transition-all duration-300 group"
                >
                  <div className="text-lg font-medium group-hover:translate-x-1 transition-transform group-hover:text-primary">
                    {channel.name}
                  </div>
                  <div className="text-sm text-muted-foreground">{channel.role}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
