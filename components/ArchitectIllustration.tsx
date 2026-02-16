"use client";
import React from "react";

const ArchitectIllustration = () => {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-visible select-none">
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.4] dark:opacity-[0.1]"
        style={{
          backgroundImage: `radial-gradient(var(--border) 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />

      {/* Increased viewBox from 200 to 240 to create a padding 'safe zone' */}
      <svg
        viewBox="-20 -20 240 240"
        className="w-full h-full max-w-md transition-colors duration-500 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <style>
          {`
            @keyframes pulse-ring {
              0% { transform: scale(0.8); opacity: 0.5; }
              100% { transform: scale(2); opacity: 0; }
            }
            @keyframes data-flow {
              0% { stroke-dashoffset: 100%; }
              100% { stroke-dashoffset: -100%; }
            }
            .flow-line {
              stroke-dasharray: 30 70;
              animation: data-flow 10s linear infinite;
            }
            .node-pulse {
              transform-origin: center;
              animation: pulse-ring 3s ease-out infinite;
            }
            .stack-text {
              font-family: var(--font-mono);
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              fill: var(--foreground);
            }
          `}
        </style>

        {/* Structural Schematic */}
        <g stroke="var(--border)" strokeWidth="0.5">
          <circle cx="100" cy="100" r="80" strokeDasharray="4 4" />
          <path d="M100 0 V200 M0 100 H200" opacity="0.3" />
        </g>

        {/* Animated Data Paths */}
        <g stroke="var(--accent)" strokeWidth="1.2" className="flow-line">
          <circle cx="100" cy="100" r="60" />
          <path d="M100 20 L180 100 L100 180 L20 100 Z" opacity="0.6" />
        </g>

        {/* Core Tech Nodes - Adjusted positions to stay within view */}
        <g>
          {/* Top: Next.js */}
          <circle cx="100" cy="20" r="3" fill="var(--foreground)" />
          <text x="108" y="22" fontSize="6" className="stack-text">
            Next.js
          </text>

          {/* Right: React */}
          <circle cx="180" cy="100" r="3" fill="var(--foreground)" />
          <text x="187" y="102" fontSize="6" className="stack-text">
            React
          </text>

          {/* Bottom: TypeScript */}
          <circle cx="100" cy="180" r="3" fill="var(--foreground)" />
          <text x="108" y="182" fontSize="6" className="stack-text">
            TypeScript
          </text>

          {/* Left: Node.js - Moved inward and added textAnchor */}
          <circle cx="20" cy="100" r="3" fill="var(--foreground)" />
          <text
            x="13"
            y="102"
            fontSize="6"
            className="stack-text"
            textAnchor="end"
          >
            Node.js
          </text>
        </g>

        {/* Central Hub */}
        <g transform="translate(100, 100)">
          <circle r="8" fill="var(--accent-secondary)" fillOpacity="0.15" />
          <circle r="3.5" fill="var(--accent-secondary)" />
          <circle
            r="8"
            stroke="var(--accent-secondary)"
            strokeWidth="0.5"
            className="node-pulse"
          />
          <text
            y="-15"
            fontSize="5"
            textAnchor="middle"
            className="stack-text"
            style={{ fill: "var(--accent-secondary)" }}
          >
            SYSTEM CORE
          </text>
        </g>

        {/* Small Metrics Labels */}
        <text
          x="150"
          y="185"
          fontSize="4"
          className="font-mono opacity-40"
          fill="var(--foreground)"
        >
          LCP: 0.8s
        </text>
        <text
          x="150"
          y="192"
          fontSize="4"
          className="font-mono opacity-40"
          fill="var(--foreground)"
        >
          FCP: 0.4s
        </text>
      </svg>

      {/* Status Badge */}
      <div className="absolute top-[15%] left-[5%] md:left-[10%] px-3 py-1.5 border border-border bg-card/60 backdrop-blur-md rounded-full text-[10px] font-mono text-foreground shadow-sm flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="opacity-80">Architecting...</span>
      </div>
    </div>
  );
};

export default ArchitectIllustration;
