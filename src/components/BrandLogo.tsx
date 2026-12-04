"use client";

import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

export function BrandLogo({
  className = "",
  size = "md",
  inverted = false,
}: BrandLogoProps) {
  const heightClass =
    size === "sm" ? "h-9" : size === "lg" ? "h-14 sm:h-16" : "h-11";

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 430 92"
        className={`${heightClass} w-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="CodeCarnival 2027 Logo"
      >
        <defs>
          <linearGradient id="ccBracketLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EC1E9B" />
            <stop offset="100%" stopColor="#7C14C2" />
          </linearGradient>
          <linearGradient id="ccBracketRight" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C14C2" />
            <stop offset="100%" stopColor="#EC1E9B" />
          </linearGradient>
          <linearGradient id="ccBadgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#54089E" />
            <stop offset="100%" stopColor="#6D11C9" />
          </linearGradient>
        </defs>

        {/* Left Main < > Brackets */}
        <path
          d="M37 15 L11 41 C8.5 43.5 8.5 48.5 11 51 L37 77 L50 77 L50 64 L31 46 L50 28 L50 15 Z"
          fill="url(#ccBracketLeft)"
        />
        <path
          d="M68 15 L94 41 C96.5 43.5 96.5 48.5 94 51 L68 77 L55 77 L55 64 L74 46 L55 28 L55 15 Z"
          fill="url(#ccBracketRight)"
        />

        {/* "C" */}
        <text
          x="108"
          y="53"
          fontFamily="system-ui, -apple-system, 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="45"
          letterSpacing="-1.5"
          fill={inverted ? "#FFFFFF" : "#54089E"}
          className={!inverted ? "dark:fill-white" : ""}
        >
          C
        </text>

        {/* Mini "< >" replacing the "o" */}
        <path
          d="M155 24 L141 37.5 C139.5 39 139.5 41.5 141 43 L155 56.5 L161 56.5 L161 49.5 L150 40 L161 30.5 L161 24 Z"
          fill="url(#ccBracketLeft)"
        />
        <path
          d="M169 24 L183 37.5 C184.5 39 184.5 41.5 183 43 L169 56.5 L163 56.5 L163 49.5 L174 40 L163 30.5 L163 24 Z"
          fill="url(#ccBracketRight)"
        />

        {/* "deCarnival" */}
        <text
          x="185"
          y="53"
          fontFamily="system-ui, -apple-system, 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="45"
          letterSpacing="-1.2"
          fill={inverted ? "#FFFFFF" : "#54089E"}
          className={!inverted ? "dark:fill-white" : ""}
        >
          deCarnival
        </text>

        {/* Decorative flanking lines for 2027 badge */}
        <line
          x1="103"
          y1="70"
          x2="122"
          y2="70"
          stroke={inverted ? "#E879F9" : "#6D11C9"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="97"
          y1="77"
          x2="117"
          y2="77"
          stroke={inverted ? "#E879F9" : "#6D11C9"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Slanted 2027 Badge */}
        <polygon points="126,62 197,62 187,86 116,86" fill="url(#ccBadgeGrad)" />
        <text
          x="156"
          y="80"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="19"
          letterSpacing="1"
          fill="#FFFFFF"
        >
          2027
        </text>

        <line
          x1="199"
          y1="70"
          x2="220"
          y2="70"
          stroke={inverted ? "#E879F9" : "#6D11C9"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="194"
          y1="77"
          x2="213"
          y2="77"
          stroke={inverted ? "#E879F9" : "#6D11C9"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
