"use client";

import { useEffect, useRef, useState } from "react";

const painPoints = [
  "High marketing spend, low confidence in results",
  "Strong offerings, weak or inconsistent public narrative",
  "Plenty of enquiries, very few high-quality conversions",
  "Tools everywhere \u2014 CRM, ads, automation \u2014 but no decision intelligence inside them",
];

const features = [
  {
    number: "01",
    title: "Demand & Intent Intelligence",
    description: "We analyze search and demand signals, geographic and segment-level interest, offering-level pull, and competitive & reputation benchmarks.",
    outcome: "A clear understanding of current perception, real demand, and where change is required.",
    visual: "demand",
  },
  {
    number: "02",
    title: "Narrative & Credibility Engineering",
    description: "We design clear positioning aligned to actual demand, leadership visibility, proof-driven storytelling, and media-content-search alignment.",
    outcome: "A coherent, credible narrative \u2014 consistent across digital, media, and discovery channels.",
    visual: "narrative",
  },
  {
    number: "03",
    title: "Conversion & Growth Engine",
    description: "We implement performance marketing, funnel design and lead quality logic, multi-channel automation, and conversion optimization at every stage.",
    outcome: "Movement from interest \u2192 intent \u2192 conversion, with visibility at every step.",
    visual: "conversion",
  },
];

function DemandVisual() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      <defs>
        <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.7 0.19 52)" />
          <stop offset="100%" stopColor="oklch(0.55 0.22 40)" />
        </linearGradient>
      </defs>
      {/* Search/demand bars */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect
            x="30"
            y={25 + i * 24}
            width="140"
            height="16"
            rx="3"
            fill="url(#orangeGrad)"
            opacity="0.15"
          >
            <animate
              attributeName="opacity"
              values="0.1;0.6;0.1"
              dur="2.5s"
              begin={`${i * 0.2}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="width"
              values={`${60 + i * 15};140;${60 + i * 15}`}
              dur="2.5s"
              begin={`${i * 0.2}s`}
              repeatCount="indefinite"
            />
          </rect>
          <circle
            cx="22"
            cy={33 + i * 24}
            r="4"
            fill="url(#orangeGrad)"
            opacity="0.4"
          >
            <animate
              attributeName="opacity"
              values="0.3;0.9;0.3"
              dur="2.5s"
              begin={`${i * 0.2}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
      <circle cx="100" cy="148" r="3" fill="url(#orangeGrad)" opacity="0.5">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function NarrativeVisual() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      {/* Central brand node */}
      <circle cx="100" cy="80" r="18" fill="oklch(0.65 0.19 52)" opacity="0.9">
        <animate attributeName="r" values="18;20;18" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="100" y="84" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="white" fontWeight="bold">B</text>

      {/* Orbiting channel nodes */}
      {["SEO", "PR", "Social", "Media", "Web"].map((label, i) => {
        const angle = (i * 72 - 90) * (Math.PI / 180);
        const radius = 52;
        return (
          <g key={label}>
            <line
              x1="100"
              y1="80"
              x2={100 + Math.cos(angle) * radius}
              y2={80 + Math.sin(angle) * radius}
              stroke="oklch(0.65 0.19 52)"
              strokeWidth="1"
              opacity="0.25"
            >
              <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </line>
            <circle
              cx={100 + Math.cos(angle) * radius}
              cy={80 + Math.sin(angle) * radius}
              r="14"
              fill="none"
              stroke="oklch(0.65 0.19 52)"
              strokeWidth="1.5"
              opacity="0.6"
            />
            <text
              x={100 + Math.cos(angle) * radius}
              y={84 + Math.sin(angle) * radius}
              textAnchor="middle"
              fontSize="7"
              fontFamily="monospace"
              fill="oklch(0.65 0.19 52)"
            >
              {label}
            </text>
          </g>
        );
      })}

      <circle cx="100" cy="80" r="30" fill="none" stroke="oklch(0.65 0.19 52)" strokeWidth="1" opacity="0">
        <animate attributeName="r" values="25;60" dur="2.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0" dur="2.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function ConversionVisual() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      {/* Funnel shape */}
      <path d="M 40 25 L 160 25 L 130 75 L 115 125 L 85 125 L 70 75 Z" fill="none" stroke="oklch(0.65 0.19 52)" strokeWidth="1.5" opacity="0.4" />

      {/* Funnel stages */}
      {[
        { y: 35, w: 110, label: "Interest" },
        { y: 60, w: 80, label: "Intent" },
        { y: 85, w: 55, label: "Qualified" },
        { y: 110, w: 30, label: "Convert" },
      ].map((stage, i) => (
        <g key={stage.label}>
          <rect
            x={100 - stage.w / 2}
            y={stage.y}
            width={stage.w}
            height="14"
            rx="2"
            fill="oklch(0.65 0.19 52)"
            opacity="0.15"
          >
            <animate
              attributeName="opacity"
              values="0.1;0.5;0.1"
              dur="2s"
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />
          </rect>
          <text
            x="100"
            y={stage.y + 10}
            textAnchor="middle"
            fontSize="7"
            fontFamily="monospace"
            fill="oklch(0.65 0.19 52)"
            opacity="0.7"
          >
            {stage.label}
          </text>
        </g>
      ))}

      {/* Arrow at bottom */}
      <path d="M 95 135 L 100 145 L 105 135" fill="none" stroke="oklch(0.65 0.19 52)" strokeWidth="2" opacity="0.6">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

function AnimatedVisual({ type }: { type: string }) {
  switch (type) {
    case "demand":
      return <DemandVisual />;
    case "narrative":
      return <NarrativeVisual />;
    case "conversion":
      return <ConversionVisual />;
    default:
      return <DemandVisual />;
  }
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 py-12 lg:py-20 border-b border-primary/10">
        {/* Number */}
        <div className="shrink-0">
          <span className="font-mono text-sm text-primary">{feature.number}</span>
        </div>

        {/* Content */}
        <div className="flex-1 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl lg:text-4xl font-display mb-4 group-hover:translate-x-2 transition-transform duration-500">
              {feature.title}
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              {feature.description}
            </p>
            <p className="text-sm font-medium text-primary">
              {feature.outcome}
            </p>
          </div>

          {/* Visual */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-48 h-40 text-foreground">
              <AnimatedVisual type={feature.visual} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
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

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Problem Statement */}
        <div className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
            <span className="w-8 h-px bg-primary/40" />
            The Gap We Address
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            What Most Organizations
            <br />
            <span className="text-muted-foreground">Experience.</span>
          </h2>

          {/* Pain points */}
          <div className="grid md:grid-cols-2 gap-4 mb-12 max-w-4xl">
            {painPoints.map((point, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-4 border border-primary/10 hover:border-primary/25 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-muted-foreground">{point}</span>
              </div>
            ))}
          </div>

          {/* Bridge copy */}
          <div className={`max-w-2xl transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            <p className="text-xl text-muted-foreground mb-2">Campaigns exist. Platforms exist. Dashboards exist.</p>
            <p className="text-xl font-medium text-foreground">
              What&apos;s missing is <span className="orange-gradient-text">designed intelligence</span> &mdash; the logic that connects data, decisions, and outcomes.
            </p>
          </div>
        </div>

        {/* Section: Intelligence Model */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
            <span className="w-8 h-px bg-primary/40" />
            The GeoDisha Intelligence Model
          </span>
          <h2 className={`text-4xl lg:text-5xl font-display tracking-tight mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            An Analytics-Backed
            <br />
            <span className="orange-gradient-text">Growth Framework.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Our model is <span className="font-medium text-foreground">industry-agnostic by design</span>, because buyer behavior follows patterns &mdash; regardless of sector.
          </p>
        </div>

        {/* Features List */}
        <div id="framework">
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
