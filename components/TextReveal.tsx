"use client";

import React, { useEffect, useState } from "react";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function TextReveal({
  text,
  className = "",
  delay = 0,
}: TextRevealProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <span
        className={`inline-block transition-transform duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
          isVisible ? "translate-y-0" : "translate-y-[110%]"
        }`}
      >
        {text}
      </span>
    </span>
  );
}
