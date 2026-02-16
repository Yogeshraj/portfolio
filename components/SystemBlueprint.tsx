"use client";
import React from "react";

const SystemBlueprint = () => {
  return (
    <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Technical Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <svg
        viewBox="0 0 200 200"
        className="w-full h-full max-w-lg text-slate-800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <style>
          {`
            @keyframes scan {
              0% { stroke-dashoffset: 100%; opacity: 0; }
              50% { opacity: 1; }
              100% { stroke-dashoffset: -100%; opacity: 0; }
            }
            @keyframes pulse {
              0%, 100% { transform: scale(1); opacity: 0.3; }
              50% { transform: scale(1.5); opacity: 1; }
            }
            .path-line {
              stroke-dasharray: 50;
              animation: scan 6s linear infinite;
            }
            .node {
              animation: pulse 4s ease-in-out infinite;
            }
          `}
        </style>

        {/* Central Hubs (Nodes) */}
        <circle className="node" cx="100" cy="100" r="2" fill="currentColor" />
        <circle
          className="node"
          cx="60"
          cy="60"
          r="1.5"
          fill="currentColor"
          style={{ animationDelay: "1s" }}
        />
        <circle
          className="node"
          cx="140"
          cy="60"
          r="1.5"
          fill="currentColor"
          style={{ animationDelay: "2s" }}
        />
        <circle
          className="node"
          cx="60"
          cy="140"
          r="1.5"
          fill="currentColor"
          style={{ animationDelay: "3s" }}
        />
        <circle
          className="node"
          cx="140"
          cy="140"
          r="1.5"
          fill="currentColor"
          style={{ animationDelay: "4s" }}
        />

        {/* Structural Paths */}
        <g stroke="currentColor" strokeWidth="0.5" opacity="0.2">
          <path d="M60 60 L140 60 L140 140 L60 140 Z" />
          <path d="M100 20 L100 180" />
          <path d="M20 100 L180 100" />
        </g>

        {/* Animated "Data" Flowing on Paths */}
        <g stroke="currentColor" strokeWidth="0.8" className="path-line">
          <path d="M60 60 L140 60" />
          <path d="M140 60 L140 140" style={{ animationDelay: "-2s" }} />
          <path d="M140 140 L60 140" style={{ animationDelay: "-4s" }} />
          <path d="M60 140 L60 60" style={{ animationDelay: "-1s" }} />
          <path d="M100 20 L100 180" style={{ animationDelay: "-3s" }} />
        </g>

        {/* Geometric Accents */}
        <rect
          x="90"
          y="90"
          width="20"
          height="20"
          stroke="currentColor"
          strokeWidth="0.2"
          opacity="0.5"
        />
        <text
          x="105"
          y="85"
          fontSize="4"
          className="font-mono opacity-40"
          fill="currentColor"
        >
          SYS_RESILIENT
        </text>
        <text
          x="25"
          y="105"
          fontSize="3"
          className="font-mono opacity-30"
          fill="currentColor"
        >
          v2.0.4
        </text>
      </svg>

      {/* Floating UI Badges */}
      <div className="absolute top-[25%] right-[20%] border border-slate-200 bg-white/50 backdrop-blur-sm p-2 text-[10px] font-mono shadow-sm hidden md:block">
        GET /performance/optimize
      </div>
      <div className="absolute bottom-[20%] left-[15%] border border-slate-200 bg-white/50 backdrop-blur-sm p-2 text-[10px] font-mono shadow-sm hidden md:block">
        STATUS: ACTIVE_NODE
      </div>
    </div>
  );
};

export default SystemBlueprint;
