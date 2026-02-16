"use client";

import React, { useEffect, useState } from "react";
// import { ChevronDown, ArrowRight, Zap } from "lucide-react";
import { TextReveal } from "@/components/TextReveal";
import { MetricItem } from "@/components/MetricItem";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 0);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 mx-auto pt-32 pb-20 overflow-hidden"
    >
      {/* Dynamic Background Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 select-none pointer-events-none opacity-[0.02] text-[20vw] font-black mono leading-none transform -rotate-12">
        YOGESH
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-end relative z-10">
        {/* Left Side: Massive Heading */}
        <div
          className={`lg:col-span-8 transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-px bg-(--accent)" />
            <span className="mono text-xs uppercase tracking-[0.3em] font-bold text-(--accent)">
              <TextReveal text="Senior Frontend Architect" delay={200} />
            </span>
          </div>

          <h1 className="leading-[0.85] mb-12">
            <TextReveal text="BUILDING" delay={400} /> <br />
            <span
              className="text-outline text-transparent opacity-80"
              style={{ WebkitTextStroke: "2px var(--foreground)" }}
            >
              <TextReveal text="RESILIENT" delay={600} />
            </span>{" "}
            <br />
            <TextReveal text="SYSTEMS." delay={800} />
          </h1>

          <p className="max-w-xl mb-12 text-xl md:text-2xl opacity-60 leading-tight font-medium">
            <TextReveal
              text="I architect high-performance React ecosystems and design systems that scale. Engineering clarity from industrial complexity."
              delay={1000}
            />
          </p>

          {/* <div className="flex flex-wrap gap-6 items-center">
            <a
              href="#projects"
              className="button-magnetic bg-(--accent) text-white border-transparent hover:bg-(--accent-secondary)"
            >
              EXPLORE MODULES <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#consulting" className="button-magnetic group">
              CONSULTING{" "}
              <Zap className="w-4 h-4 text-(--accent) group-hover:text-white" />
            </a>
          </div> */}
        </div>

        {/* Right Side: Telemetry Metrics */}
        <div
          className={`lg:col-span-4 transition-all duration-1000 delay-500 transform ${
            isVisible ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"
          }`}
        >
          <div className="border border-(--divider) bg-(--background)/40 backdrop-blur-xl p-1">
            <div className="border border-(--divider) divide-y divide-(--divider)">
              <MetricItem label="Experience" value="08+" unit="YRS" />
              <MetricItem label="Efficiency" value="40%" unit="INC" />
              <MetricItem label="Core Stack" value="REACT" unit="SYS" />
              <MetricItem label="Availability" value="ACTIVE" unit="STTS" />
            </div>
          </div>

          <div className="mt-8 flex justify-between items-center px-2">
            <div className="flex items-center gap-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              <span className="mono text-[10px] opacity-40 uppercase tracking-widest">
                Global Node Sync
              </span>
            </div>
            <span className="mono text-[10px] opacity-40 uppercase tracking-widest">
              v.2026.02
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-opacity duration-1000 delay-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <a
          href="#projects"
          className="flex flex-col items-center gap-4 mono text-[10px] opacity-40 hover:opacity-100 transition-opacity uppercase tracking-[0.5em] group"
        >
          <span className="[writing-mode:vertical-lr]">SCROLL</span>
          <div className="w-px h-16 bg-gradient-to-b from-(--accent) to-transparent group-hover:h-24 transition-all duration-500" />
        </a>
      </div>
    </section>
  );
}
