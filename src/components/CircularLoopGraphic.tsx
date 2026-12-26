"use client";

import React from "react";
import { motion } from "framer-motion";

interface CircularLoopGraphicProps {
  className?: string;
  activeStageIndex?: number;
}

const NODES = [
  { label: "01 Collect", angle: -90 },
  { label: "02 Inspect", angle: -30 },
  { label: "03 Refurbish", angle: 30 },
  { label: "04 Dismantle", angle: 90 },
  { label: "05 Process", angle: 150 },
  { label: "06 Return", angle: 210 },
];

export function CircularLoopGraphic({
  className = "",
  activeStageIndex = 5,
}: CircularLoopGraphicProps) {
  const cx = 220;
  const cy = 220;
  const r = 152;

  return (
    <div className={`relative w-full max-w-[440px] aspect-square mx-auto ${className}`}>
      <svg
        viewBox="0 0 440 440"
        className="w-full h-full"
        role="img"
        aria-label="Circular economy material recovery lifecycle diagram connecting collection, inspection, refurbishment, dismantling, recycling and return to manufacturing"
      >
        <defs>
          <linearGradient id="copperArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D0A66B" />
            <stop offset="55%" stopColor="#348E61" />
            <stop offset="100%" stopColor="#D0A66B" />
          </linearGradient>
        </defs>

        {/* Subtle reference rings */}
        <circle
          cx={cx}
          cy={cy}
          r={186}
          fill="none"
          stroke="rgba(243,244,239,0.08)"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(243,244,239,0.16)"
          strokeWidth="1.5"
        />
        <circle
          cx={cx}
          cy={cy}
          r={104}
          fill="none"
          stroke="rgba(208,166,107,0.22)"
          strokeWidth="1"
        />

        {/* Rotating animated material flow ring */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="url(#copperArc)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="240 720"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ originX: "220px", originY: "220px" }}
        />

        {/* Inner rotating dashed recovery stream */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={126}
          fill="none"
          stroke="#26734D"
          strokeWidth="1.2"
          strokeDasharray="8 12"
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ originX: "220px", originY: "220px" }}
        />

        {/* Central emblem */}
        <circle cx={cx} cy={cy} r={68} fill="#0C2A1F" stroke="rgba(208,166,107,0.45)" strokeWidth="1.2" />
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          fill="#D0A66B"
          fontSize="10"
          fontWeight="600"
          letterSpacing="2.2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          CLOSED LOOP
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill="#F3F4EF"
          fontSize="16"
          fontWeight="600"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Value Recovery
        </text>

        {/* Stage Nodes */}
        {NODES.map((node, index) => {
          const rad = (node.angle * Math.PI) / 180;
          const x = cx + Math.cos(rad) * r;
          const y = cy + Math.sin(rad) * r;
          const lx = cx + Math.cos(rad) * (r + 34);
          const ly = cy + Math.sin(rad) * (r + 34);
          const isActive = index === activeStageIndex;
          const isPassed = index <= activeStageIndex;

          return (
            <g key={node.label}>
              {isActive && (
                <motion.circle
                  cx={x}
                  cy={y}
                  r={15}
                  fill="rgba(208,166,107,0.18)"
                  stroke="#D0A66B"
                  strokeWidth="1"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.9, 0.25, 0.9] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ originX: `${x}px`, originY: `${y}px` }}
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={isActive ? 7 : 5}
                fill={isActive ? "#D0A66B" : isPassed ? "#348E61" : "#171D19"}
                stroke={isActive ? "#F3F4EF" : "#D0A66B"}
                strokeWidth="1.5"
              />
              <text
                x={lx}
                y={ly + 4}
                textAnchor="middle"
                fill={isActive ? "#D0A66B" : "rgba(243,244,239,0.72)"}
                fontSize="10.5"
                fontWeight={isActive ? "600" : "500"}
                letterSpacing="0.8"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {node.label.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
