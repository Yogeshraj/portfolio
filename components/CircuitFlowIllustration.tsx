"use client";

import { useEffect, useState } from "react";

export default function CircuitFlowIllustration() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 400"
        className={`transition-opacity duration-1000 ${mounted ? "opacity-100" : "opacity-0"}`}
      >
        {/* Circuit paths */}
        <g
          className="text-[rgb(var(--border))]"
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
        >
          {/* Horizontal lines */}
          <line
            x1="50"
            y1="100"
            x2="350"
            y2="100"
            strokeDasharray="5,5"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="200"
            x2="350"
            y2="200"
            strokeDasharray="5,5"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="300"
            x2="350"
            y2="300"
            strokeDasharray="5,5"
            opacity="0.4"
          />

          {/* Vertical lines */}
          <line
            x1="120"
            y1="50"
            x2="120"
            y2="350"
            strokeDasharray="5,5"
            opacity="0.4"
          />
          <line
            x1="200"
            y1="50"
            x2="200"
            y2="350"
            strokeDasharray="5,5"
            opacity="0.4"
          />
          <line
            x1="280"
            y1="50"
            x2="280"
            y2="350"
            strokeDasharray="5,5"
            opacity="0.4"
          />

          {/* Connection paths */}
          <path d="M 120 100 L 200 100 L 200 200" opacity="0.3" />
          <path d="M 200 200 L 280 200 L 280 300" opacity="0.3" />
          <path d="M 280 100 L 200 200" opacity="0.3" />
        </g>

        {/* Circuit nodes */}
        <g className="text-[rgb(var(--accent-primary))]">
          {/* Node definitions */}
          {[
            { x: 120, y: 100, label: "UI", delay: 0 },
            { x: 200, y: 100, label: "State", delay: 0.2 },
            { x: 280, y: 100, label: "API", delay: 0.4 },
            { x: 200, y: 200, label: "Logic", delay: 0.6 },
            { x: 120, y: 300, label: "Data", delay: 0.8 },
            { x: 280, y: 300, label: "Cache", delay: 1 },
          ].map((node, index) => (
            <g key={index}>
              {/* Node circle with pulse */}
              <circle
                cx={node.x}
                cy={node.y}
                r="8"
                fill="rgb(var(--accent-primary))"
                opacity="0.2"
                className="animate-pulse"
                style={{ animationDelay: `${node.delay}s` }}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="12"
                fill="none"
                stroke="rgb(var(--accent-primary))"
                strokeWidth="1.5"
                opacity="0.6"
                className="animate-ping-slow"
                style={{ animationDelay: `${node.delay}s` }}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="4"
                fill="rgb(var(--accent-primary))"
              />

              {/* Label */}
              <text
                x={node.x}
                y={node.y + 30}
                textAnchor="middle"
                className="font-mono text-[10px] fill-[rgb(var(--text-muted))]"
              >
                {node.label}
              </text>
            </g>
          ))}
        </g>

        {/* Flowing data particles */}
        <g className="text-[rgb(var(--accent-primary))]">
          {/* Particle 1: UI to State */}
          <circle r="3" fill="currentColor">
            <animateMotion
              dur="3s"
              repeatCount="indefinite"
              path="M 120 100 L 200 100"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Particle 2: State to Logic */}
          <circle r="3" fill="currentColor">
            <animateMotion
              dur="2.5s"
              repeatCount="indefinite"
              begin="0.5s"
              path="M 200 100 L 200 200"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="2.5s"
              begin="0.5s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Particle 3: API to State */}
          <circle r="3" fill="currentColor">
            <animateMotion
              dur="2.8s"
              repeatCount="indefinite"
              begin="1s"
              path="M 280 100 L 200 100"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="2.8s"
              begin="1s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Particle 4: Logic to Cache */}
          <circle r="3" fill="currentColor">
            <animateMotion
              dur="3.2s"
              repeatCount="indefinite"
              begin="1.5s"
              path="M 200 200 L 280 200 L 280 300"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="3.2s"
              begin="1.5s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Particle 5: Logic to Data */}
          <circle r="3" fill="currentColor">
            <animateMotion
              dur="2.7s"
              repeatCount="indefinite"
              begin="0.8s"
              path="M 200 200 L 120 300"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="2.7s"
              begin="0.8s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* Corner brackets for tech feel */}
        <g
          className="text-[rgb(var(--accent-primary))]"
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
          opacity="0.3"
        >
          {/* Top left */}
          <path d="M 40 40 L 40 70 M 40 40 L 70 40" />
          {/* Top right */}
          <path d="M 360 40 L 360 70 M 360 40 L 330 40" />
          {/* Bottom left */}
          <path d="M 40 360 L 40 330 M 40 360 L 70 360" />
          {/* Bottom right */}
          <path d="M 360 360 L 360 330 M 360 360 L 330 360" />
        </g>

        {/* Scanning line effect */}
        <line
          x1="0"
          y1="0"
          x2="400"
          y2="0"
          stroke="rgb(var(--accent-primary))"
          strokeWidth="1"
          opacity="0.3"
        >
          <animate
            attributeName="y1"
            values="0;400;0"
            dur="4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="y2"
            values="0;400;0"
            dur="4s"
            repeatCount="indefinite"
          />
        </line>
      </svg>

      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[rgb(var(--accent-primary))]/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[rgb(var(--accent-primary))]/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <style jsx>{`
        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 0;
          }
        }

        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
}
