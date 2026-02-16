"use client";

import React from "react";

const metrics = [
  { label: "Core Web Vitals", value: "PASSED", status: "success" },
  { label: "React Runtime", value: "STABLE", status: "success" },
  { label: "Load Time", value: "112ms", status: "success" },
  { label: "Architecture", value: "ATOMIC", status: "warning" },
  { label: "Security", value: "ENCRYPTED", status: "success" },
];

export function MetricsBand() {
  return (
    <div className="w-full bg-(--foreground) text-(--background) overflow-hidden relative">
      <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] px-4">
        {[...metrics, ...metrics, ...metrics].map((metric, index) => (
          <div key={index} className="flex items-center gap-8 mx-12">
            <div className="flex items-center gap-3">
              <span className="mono text-[10px] uppercase tracking-widest opacity-40">
                {metric.label}
              </span>
              <span
                className={`mono text-xs font-bold ${metric.status === "warning" ? "text-(--accent-secondary)" : "text-(--accent)"}`}
              >
                {metric.value}
              </span>
            </div>
            <span className="w-px h-3 bg-(--background) opacity-20" />
          </div>
        ))}
      </div>

      {/* Overlay labels */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-(--foreground) px-2 z-10">
        <span className="mono text-[8px] font-bold tracking-[0.4em] opacity-30 uppercase">
          Telemetry_Output
        </span>
      </div>
    </div>
  );
}
