"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Scale, Leaf, Briefcase, GraduationCap, Compass, Info } from "lucide-react";

interface CounterProps {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

function CounterUpNumber({
  to,
  prefix = "",
  suffix = "",
}: CounterProps) {
  return (
    <span className="tabular-nums whitespace-nowrap">
      {prefix}
      {to.toLocaleString()}
      {suffix}
    </span>
  );
}

type CycleStep = {
  num: string;
  title: string;
  description: string;
  accent: "navy" | "crimson";
};

const CYCLE_STEPS: CycleStep[] = [
  {
    num: "01",
    title: "Understand",
    description: "Study learner needs and contexts.",
    accent: "navy",
  },
  {
    num: "02",
    title: "Design",
    description: "Develop relevant programmes and learning experiences.",
    accent: "crimson",
  },
  {
    num: "03",
    title: "Deliver",
    description: "Implement programmes through educators and partners.",
    accent: "navy",
  },
  {
    num: "04",
    title: "Measure",
    description: "Track participation and learning outcomes.",
    accent: "crimson",
  },
  {
    num: "05",
    title: "Improve",
    description: "Use evidence and feedback to improve programmes.",
    accent: "navy",
  },
];

function CycleAnimatedIcon({ num }: { num: string }) {
  switch (num) {
    case "01":
      return (
        <svg viewBox="0 0 44 44" className="w-9 h-9" aria-hidden="true">
          <circle cx="22" cy="22" r="16" fill="none" stroke="#04315D" strokeWidth="1.8" strokeOpacity="0.22" />
          <circle cx="22" cy="22" r="11" fill="none" stroke="#04315D" strokeWidth="1.5" strokeDasharray="3 3" className="animate-spin" style={{ transformOrigin: "22px 22px", animationDuration: "14s" }} />
          <polygon points="22,11 25,22 22,25 19,22" fill="#A21246">
            <animateTransform attributeName="transform" type="rotate" values="-18 22 22; 18 22 22; -18 22 22" dur="3.6s" repeatCount="indefinite" />
          </polygon>
          <polygon points="22,33 25,22 22,19 19,22" fill="#04315D" fillOpacity="0.45">
            <animateTransform attributeName="transform" type="rotate" values="-18 22 22; 18 22 22; -18 22 22" dur="3.6s" repeatCount="indefinite" />
          </polygon>
          <circle cx="22" cy="22" r="2.2" fill="#FFFFFF" stroke="#04315D" strokeWidth="1.4" />
        </svg>
      );
    case "02":
      return (
        <svg viewBox="0 0 44 44" className="w-9 h-9" aria-hidden="true">
          <circle cx="22" cy="19" r="11" fill="#A21246" fillOpacity="0.12">
            <animate attributeName="r" values="9;13;9" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.2;0.05;0.2" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <path d="M22 10a8 8 0 0 0-5 14.2c.7.6 1.2 1.5 1.3 2.5h7.4c.1-1 .6-1.9 1.3-2.5A8 8 0 0 0 22 10z" fill="none" stroke="#A21246" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18.5 30h7M19.5 33.5h5" stroke="#04315D" strokeWidth="2" strokeLinecap="round" />
          <g stroke="#A21246" strokeWidth="1.8" strokeLinecap="round">
            <line x1="22" y1="4" x2="22" y2="6.5">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" repeatCount="indefinite" />
            </line>
            <line x1="33" y1="8" x2="31.2" y2="9.8">
              <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
            </line>
            <line x1="11" y1="8" x2="12.8" y2="9.8">
              <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
            </line>
          </g>
        </svg>
      );
    case "03":
      return (
        <svg viewBox="0 0 44 44" className="w-9 h-9" aria-hidden="true">
          <path d="M7 33 Q15 26 22 24" fill="none" stroke="#A21246" strokeWidth="1.6" strokeDasharray="3 3" className="animate-dash-flow" />
          <g>
            <animateTransform attributeName="transform" type="translate" values="-1.5,1.5; 2,-2; -1.5,1.5" dur="2.8s" repeatCount="indefinite" />
            <path d="M35 9 L12 19 L20.5 22.5 L24 31 Z" fill="#04315D" fillOpacity="0.12" stroke="#04315D" strokeWidth="2" strokeLinejoin="round" />
            <line x1="35" y1="9" x2="20.5" y2="22.5" stroke="#A21246" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      );
    case "04":
      return (
        <svg viewBox="0 0 44 44" className="w-9 h-9" aria-hidden="true">
          <line x1="8" y1="34" x2="36" y2="34" stroke="#04315D" strokeWidth="2" strokeLinecap="round" />
          <rect x="11" y="21" width="5" height="13" rx="1.5" fill="#04315D" fillOpacity="0.7" className="animate-bar-1" />
          <rect x="19.5" y="13" width="5" height="21" rx="1.5" fill="#A21246" className="animate-bar-2" />
          <rect x="28" y="17" width="5" height="17" rx="1.5" fill="#04315D" className="animate-bar-3" />
          <circle cx="22" cy="9" r="2.2" fill="#A21246" className="animate-float-dot" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 44 44" className="w-9 h-9" aria-hidden="true">
          <path d="M8 31 L17 22 L24 26 L35 12" fill="none" stroke="#04315D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 12 H35 V19" fill="none" stroke="#A21246" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="35" cy="12" r="3" fill="#A21246">
            <animate attributeName="r" values="2.5;4.5;2.5" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="1;0.4;1" dur="2.2s" repeatCount="indefinite" />
          </circle>
        </svg>
      );
  }
}

export default function ImpactPage() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const [journeyProgress, setJourneyProgress] = useState(0.2);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = journeyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.72;
      const total = rect.height + vh * 0.25;
      const raw = (start - rect.top) / total;
      const clamped = Math.max(0.08, Math.min(1, raw));
      setJourneyProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#F8F5EF] flex flex-col text-[#2D3748]">
      <style jsx>{`
        @keyframes dashFlow {
          to {
            stroke-dashoffset: -48;
          }
        }
        @keyframes barPulse {
          0%, 100% {
            transform: scaleY(0.72);
            opacity: 0.75;
          }
          50% {
            transform: scaleY(1);
            opacity: 1;
          }
        }
        @keyframes gaugeSweep {
          0% {
            stroke-dashoffset: 110;
          }
          50% {
            stroke-dashoffset: 24;
          }
          100% {
            stroke-dashoffset: 110;
          }
        }
        @keyframes floatDot {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        .animate-dash-flow {
          animation: dashFlow 2.4s linear infinite;
        }
        .animate-gauge-sweep {
          animation: gaugeSweep 4s ease-in-out infinite;
        }
        .animate-bar-1 {
          transform-origin: bottom;
          animation: barPulse 2.2s ease-in-out infinite 0s;
        }
        .animate-bar-2 {
          transform-origin: bottom;
          animation: barPulse 2.2s ease-in-out infinite 0.25s;
        }
        .animate-bar-3 {
          transform-origin: bottom;
          animation: barPulse 2.2s ease-in-out infinite 0.5s;
        }
        .animate-bar-4 {
          transform-origin: bottom;
          animation: barPulse 2.2s ease-in-out infinite 0.75s;
        }
        .animate-float-dot {
          animation: floatDot 3s ease-in-out infinite;
        }
      `}</style>

      <Navbar />

      {/* ============================================================== */}
      {/* SECTION 01 — INVESTOR IMPACT & UNIT ECONOMICS DASHBOARD HERO   */}
      {/* ============================================================== */}
      <section
        id="impact-at-scale"
        className="scroll-mt-20 relative w-full bg-gradient-to-b from-white via-white to-[#FAF8F5] border-b border-[#E8E2D7] py-8 sm:py-12 lg:py-14 overflow-hidden"
      >
        {/* Subtle Crimson & Navy Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#A21246]/[0.05] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#04315D]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          {/* Headline (Upright in one colour, line-height >= 1.3) */}
          <div className="max-w-3xl mb-8 sm:mb-10">
            <h1 className="font-serif text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.3] tracking-[-0.025em] text-[#04315D] font-normal">
              604,000+ children reached. 54 million learner-hours a year.
            </h1>
          </div>

          {/* Dashboard Grid: Scale Headlines (Left) + Cost Efficiency Figures (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mb-7 items-stretch">
            {/* LEFT: 3 Animated Headline Scale Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Card 1: Total Reach (604K+) with Animated Network Ripple SVG */}
              <div className="group relative bg-white border border-[#E8E2D7] hover:border-[#A21246]/45 rounded-2xl p-5 sm:p-5.5 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A21246] to-[#D92D65]" />

                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#A21246]">
                    Total Reach
                  </span>

                  {/* Animated Ripple Network SVG */}
                  <svg
                    viewBox="0 0 48 48"
                    className="w-11 h-11 shrink-0"
                    aria-hidden="true"
                  >
                    <circle
                      cx="24"
                      cy="24"
                      r="18"
                      fill="none"
                      stroke="#A21246"
                      strokeWidth="1.2"
                      strokeOpacity="0.2"
                      strokeDasharray="3 3"
                      className="animate-spin"
                      style={{ transformOrigin: "24px 24px", animationDuration: "18s" }}
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="12"
                      fill="#A21246"
                      fillOpacity="0.1"
                    >
                      <animate
                        attributeName="r"
                        values="9;15;9"
                        dur="2.8s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="fill-opacity"
                        values="0.22;0.04;0.22"
                        dur="2.8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx="24" cy="24" r="4.5" fill="#A21246" />
                    <circle cx="11" cy="14" r="2.2" fill="#04315D" className="animate-float-dot" />
                    <circle cx="37" cy="16" r="2.2" fill="#04315D" className="animate-float-dot" />
                    <circle cx="35" cy="35" r="2.2" fill="#A21246" className="animate-float-dot" />
                  </svg>
                </div>

                <div>
                  <div className="font-serif text-[40px] sm:text-[38px] xl:text-[42px] font-bold tracking-tight leading-none text-[#04315D] mb-2 whitespace-nowrap">
                    <CounterUpNumber to={604} suffix="K+" />
                  </div>
                  <p className="text-[13px] font-medium text-[#556987] leading-snug">
                    Children reached across India
                  </p>
                </div>

                <div className="w-full h-1.5 bg-[#F1EBE1] rounded-full overflow-hidden mt-4">
                  <div className="h-full bg-gradient-to-r from-[#A21246] to-[#04315D] w-3/4 group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
              </div>

              {/* Card 2: Learning Depth (90 hours) with Animated Circular Gauge SVG */}
              <div className="group relative bg-white border border-[#E8E2D7] hover:border-[#04315D]/45 rounded-2xl p-5 sm:p-5.5 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#04315D]" />

                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#04315D]">
                    Learning Depth
                  </span>

                  {/* Animated Circular Progress Arc SVG */}
                  <svg
                    viewBox="0 0 48 48"
                    className="w-11 h-11 shrink-0"
                    aria-hidden="true"
                  >
                    <circle
                      cx="24"
                      cy="24"
                      r="17"
                      fill="none"
                      stroke="#E8E2D7"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="17"
                      fill="none"
                      stroke="#04315D"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="107"
                      className="animate-gauge-sweep"
                      transform="rotate(-90 24 24)"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="9"
                      fill="none"
                      stroke="#A21246"
                      strokeWidth="2"
                      strokeDasharray="3 4"
                      className="animate-spin"
                      style={{ transformOrigin: "24px 24px", animationDuration: "12s" }}
                    />
                    <circle cx="24" cy="24" r="3" fill="#A21246" />
                  </svg>
                </div>

                <div>
                  <div className="font-serif text-[38px] sm:text-[36px] xl:text-[38px] font-bold tracking-tight leading-none text-[#04315D] mb-2 whitespace-nowrap">
                    <CounterUpNumber to={90} suffix=" hrs" />
                  </div>
                  <p className="text-[13px] font-medium text-[#556987] leading-snug">
                    Hours per child, per year
                  </p>
                </div>

                <div className="w-full h-1.5 bg-[#F1EBE1] rounded-full overflow-hidden mt-4">
                  <div className="h-full bg-[#04315D] w-3/4 group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
              </div>

              {/* Card 3: Annual Exposure (About 54M on ONE line!) with Animated Rising Bars & Curve SVG */}
              <div className="group relative bg-white border border-[#E8E2D7] hover:border-[#A21246]/45 rounded-2xl p-5 sm:p-5.5 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#04315D] to-[#A21246]" />

                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#A21246]">
                    Annual Exposure
                  </span>

                  {/* Animated Compound Growth Bars SVG */}
                  <svg
                    viewBox="0 0 48 48"
                    className="w-11 h-11 shrink-0"
                    aria-hidden="true"
                  >
                    <rect
                      x="7"
                      y="26"
                      width="6"
                      height="15"
                      rx="2"
                      fill="#04315D"
                      fillOpacity="0.35"
                      className="animate-bar-1"
                    />
                    <rect
                      x="16"
                      y="20"
                      width="6"
                      height="21"
                      rx="2"
                      fill="#04315D"
                      fillOpacity="0.65"
                      className="animate-bar-2"
                    />
                    <rect
                      x="25"
                      y="14"
                      width="6"
                      height="27"
                      rx="2"
                      fill="#A21246"
                      fillOpacity="0.75"
                      className="animate-bar-3"
                    />
                    <rect
                      x="34"
                      y="8"
                      width="6"
                      height="33"
                      rx="2"
                      fill="#A21246"
                      className="animate-bar-4"
                    />
                    <path
                      d="M8 22 L19 16 L28 11 L38 5"
                      fill="none"
                      stroke="#04315D"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeDasharray="4 3"
                      className="animate-dash-flow"
                    />
                  </svg>
                </div>

                <div>
                  <div className="font-serif text-[38px] sm:text-[34px] xl:text-[38px] font-bold tracking-tight leading-none text-[#A21246] mb-2 whitespace-nowrap">
                    <CounterUpNumber to={54} suffix="M" />
                  </div>
                  <p className="text-[13px] font-medium text-[#556987] leading-snug">
                    About 54 million annual learner-hours
                  </p>
                </div>

                <div className="w-full h-1.5 bg-[#F1EBE1] rounded-full overflow-hidden mt-4">
                  <div className="h-full bg-gradient-to-r from-[#A21246] to-[#04315D] w-4/5 group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
              </div>
            </div>

            {/* RIGHT: Cost & Capital Efficiency Dark Navy Showcase Card */}
            <div className="lg:col-span-5 relative bg-gradient-to-br from-[#04315D] via-[#063A6E] to-[#032445] text-white rounded-2xl p-5 sm:p-6 shadow-xl overflow-hidden flex flex-col justify-between">
              {/* Subtle Crimson Glow Accent inside Dark Card */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#A21246]/30 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-3 mb-4">
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#FBCFE8] font-bold">
                  Investor Unit Economics
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-[#A21246] text-white px-2.5 py-0.5 rounded-full font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  High Efficiency
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
                <div className="flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-white/15 pb-4 sm:pb-0 sm:pr-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-white/75 font-semibold">
                    Cost / Learner
                  </span>
                  <div className="font-serif text-[38px] sm:text-[36px] font-bold leading-none text-white my-2 whitespace-nowrap">
                    ~$0.75
                  </div>
                  <p className="text-[12.5px] sm:text-[12px] text-white/80 leading-snug">
                    Capital raised per child
                  </p>
                </div>

                <div className="flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-white/15 pb-4 sm:pb-0 sm:pr-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#FBCFE8] font-semibold">
                    Cost / Session Hr
                  </span>
                  <div className="font-serif text-[38px] sm:text-[36px] font-bold leading-none text-white my-2 whitespace-nowrap">
                    &lt;1¢
                  </div>
                  <p className="text-[12.5px] sm:text-[12px] text-white/80 leading-snug">
                    Per learner-hour delivered
                  </p>
                </div>

                <div className="flex flex-col justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-white/75 font-semibold">
                    Total Capital
                  </span>
                  <div className="font-serif text-[38px] sm:text-[36px] font-bold leading-none text-white my-2 whitespace-nowrap">
                    $450K
                  </div>
                  <p className="text-[12.5px] sm:text-[12px] text-white/80 leading-snug">
                    Investment deployed
                  </p>
                </div>
              </div>

              {/* Animated Efficiency Flow Bar */}
              <div className="relative z-10 mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-mono text-white/75">
                <span>$450K Capital</span>
                <svg viewBox="0 0 80 10" className="w-16 h-2.5 shrink-0" aria-hidden="true">
                  <line
                    x1="2"
                    y1="5"
                    x2="78"
                    y2="5"
                    stroke="#A21246"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    className="animate-dash-flow"
                  />
                </svg>
                <span className="text-[#FBCFE8] font-semibold">~54M Hrs/Yr</span>
              </div>
            </div>
          </div>

          {/* One Short Explanation of How Ignis Gets There */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FAF8F5] border-l-4 border-[#A21246] border-y border-r border-[#E8E2D7] rounded-r-2xl px-5 py-4 shadow-2xs">
            <p className="text-base text-[#04315D] leading-relaxed font-medium max-w-[72ch]">
              <strong className="text-[#A21246] font-semibold">How Ignis gets there:</strong>{" "}
              By investing $450,000 into shared research, educator capacity, technology, and partner distribution networks, Ignis delivers 90 hours of sustained learning per student per year (about 54 million learner-hours annually) at under 1¢ per learner-hour.
            </p>
            <span className="text-xs font-mono text-[#475569] shrink-0">
              *Based on 604K+ reach &amp; $450K capital raised
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 02 — REACH vs DEPTH (Immediately After Impact Stats)   */}
      {/* ============================================================== */}
      <section
        id="reach-depth"
        className="scroll-mt-20 py-10 sm:py-14 bg-[#F8F5EF] border-b border-[#E8E2D7]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#04315D] font-normal">
                Reach vs Depth
              </h2>
            </div>
            <p className="text-base text-[#475569] max-w-[60ch]">
              We measure more than the number of learners reached—combining broad ecosystem scale with deep classroom engagement.
            </p>
          </div>

          {/* Two Contrasting Visual Blocks: REACH (Light/Crimson) vs DEPTH (Dark Navy) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* BLOCK 1: REACH (Warm White & Crimson) */}
            <div className="relative bg-white border border-[#E8E2D7] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#A21246]" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                  <span className="text-xs font-mono uppercase tracking-[0.16em] font-bold text-[#A21246]">
                    Reach
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#A21246] bg-[#A21246]/10 px-3 py-1 rounded-full">
                    604K+ Total Learners
                  </span>
                </div>

                <h3 className="font-serif text-[24px] sm:text-[28px] font-bold text-[#04315D] leading-snug mb-2">
                  Learners reached directly and through partnerships
                </h3>
                <p className="text-base text-[#556987] leading-relaxed mb-6 max-w-[60ch]">
                  Combining direct school delivery with NGO, CSR, and government partner networks lets Ignis reach large populations while staying grounded in real classrooms.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="bg-[#FAF8F5] border border-[#E8E2D7] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#A21246]">
                        Direct Delivery
                      </span>
                      <span className="text-xs font-mono font-bold text-[#A21246]">67%</span>
                    </div>
                    <div className="font-serif text-[32px] font-bold text-[#04315D] leading-none mb-1.5">
                      404K+
                    </div>
                    <p className="text-[13px] text-[#556987] leading-snug">
                      Reached directly through Ignis-led school &amp; community programmes
                    </p>
                  </div>

                  <div className="bg-[#FAF8F5] border border-[#E8E2D7] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#04315D]">
                        Partner Scale
                      </span>
                      <span className="text-xs font-mono font-bold text-[#04315D]">33%</span>
                    </div>
                    <div className="font-serif text-[32px] font-bold text-[#04315D] leading-none mb-1.5">
                      200K+
                    </div>
                    <p className="text-[13px] text-[#556987] leading-snug">
                      Reached through NGOs, CSR foundations &amp; government systems
                    </p>
                  </div>
                </div>
              </div>

              {/* Visual Split Proportion Bar */}
              <div className="pt-4 border-t border-[#E8E2D7]">
                <div className="flex items-center justify-between text-xs font-mono font-semibold text-[#556987] mb-2">
                  <span>Direct Delivery (404K+)</span>
                  <span>Partner Scale (200K+)</span>
                </div>
                <div className="w-full h-3 bg-[#F1EBE1] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[#A21246] w-[67%] transition-all duration-700" />
                  <div className="h-full bg-[#04315D] w-[33%] transition-all duration-700" />
                </div>
              </div>
            </div>

            {/* BLOCK 2: DEPTH (Contrasting Deep Navy & Crimson Highlight) */}
            <div className="relative bg-gradient-to-br from-[#04315D] via-[#063A6E] to-[#032445] text-white rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#A21246]/30 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-mono uppercase tracking-[0.16em] font-bold text-[#FBCFE8]">
                    Depth
                  </span>
                  <span className="text-xs font-mono font-semibold bg-[#A21246] text-white px-3 py-1 rounded-full">
                    Sustained Intensity
                  </span>
                </div>

                <h3 className="font-serif text-[24px] sm:text-[28px] font-bold text-white leading-snug mb-2">
                  Learning hours, engagement and programme intensity
                </h3>
                <p className="text-base text-white/80 leading-relaxed mb-6 max-w-[60ch]">
                  Impact depends on sustained classroom time, participatory practice, and continuous teacher support across the school year.
                </p>

                {/* Highlighted Estimated Annual Learner-Hours */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-5 mb-5 backdrop-blur-xs">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#FBCFE8] font-semibold block mb-1.5">
                    Estimated Annual Learner-Hours
                  </span>
                  <div className="font-serif text-[36px] sm:text-[44px] font-bold text-white leading-none mb-2 whitespace-nowrap">
                    48–72 Million
                  </div>
                  <p className="text-[13.5px] text-white/80 leading-snug">
                    604,000+ learners × sustained annual engagement (90 hrs/yr average; ~54M verified baseline)
                  </p>
                </div>
              </div>

              <div className="relative z-10 bg-white/10 border-l-4 border-[#FBCFE8] rounded-r-xl px-4 py-3 text-sm sm:text-[14.5px] text-white/95 leading-snug">
                <strong className="text-[#FBCFE8] font-semibold">Short-term outcomes:</strong>{" "}
                confidence, communication skills, higher marks and better overall performance.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 03 — HOW IMPACT IS CREATED (Animated Continuous Loop)  */}
      {/* ============================================================== */}
      <section
        id="how-impact-is-created"
        className="scroll-mt-20 relative w-full bg-white border-b border-[#E8E2D7] py-10 sm:py-14 overflow-hidden"
      >
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#04315D] font-normal">
                How Impact Is Created
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#556987] max-w-md">
              One unified operating loop designed to learn and improve while it scales.
            </p>
          </div>

          {/* Vertical Winding S-Curve Serpentine Journey */}
          <div ref={journeyRef} className="relative max-w-[1100px] mx-auto pt-4 pb-2">
            {/* Desktop Winding S-Curve SVG Track + Scroll-Drawn Glowing Line */}
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="serpentineGlowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#04315D" />
                  <stop offset="50%" stopColor="#A21246" />
                  <stop offset="100%" stopColor="#04315D" />
                </linearGradient>
                <filter id="serpentineGlow" x="-30%" y="-10%" width="160%" height="120%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Dashed Inactive Track */}
              <path
                d="M 440 20 L 440 100 C 440 200, 560 200, 560 300 C 560 400, 440 400, 440 500 C 440 600, 560 600, 560 700 C 560 800, 440 800, 440 900 L 440 980"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="2.5"
                strokeDasharray="7 7"
                strokeLinecap="round"
              />

              {/* Smooth Scroll-Drawn Glowing Active Curve */}
              <path
                d="M 440 20 L 440 100 C 440 200, 560 200, 560 300 C 560 400, 440 400, 440 500 C 440 600, 560 600, 560 700 C 560 800, 440 800, 440 900 L 440 980"
                fill="none"
                stroke="url(#serpentineGlowGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                pathLength={1000}
                strokeDasharray="1000"
                strokeDashoffset={1000 * (1 - journeyProgress)}
                filter="url(#serpentineGlow)"
                style={{ transition: "stroke-dashoffset 120ms ease-out" }}
              />
            </svg>

            {/* Desktop Glowing Circular Ring Nodes Positioned Along the S-Curve */}
            <div className="hidden md:block absolute inset-0 pointer-events-none z-10" aria-hidden="true">
              {[
                { x: "44%", y: "10%", threshold: 0.08, accent: "navy" },
                { x: "56%", y: "30%", threshold: 0.28, accent: "crimson" },
                { x: "44%", y: "50%", threshold: 0.48, accent: "navy" },
                { x: "56%", y: "70%", threshold: 0.68, accent: "crimson" },
                { x: "44%", y: "90%", threshold: 0.86, accent: "navy" },
              ].map((node, idx) => {
                const isActive = journeyProgress >= node.threshold;
                const isCrimson = node.accent === "crimson";
                return (
                  <div
                    key={idx}
                    style={{ left: node.x, top: node.y }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-2 ${
                        isActive
                          ? isCrimson
                            ? "bg-white border-[#A21246] shadow-[0_0_20px_rgba(162,18,70,0.45)] scale-110"
                            : "bg-white border-[#04315D] shadow-[0_0_20px_rgba(4,49,93,0.4)] scale-110"
                          : "bg-[#FAF8F5] border-[#CBD5E1] scale-95 opacity-75"
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full transition-colors duration-500 ${
                          isActive
                            ? isCrimson
                              ? "bg-[#A21246]"
                              : "bg-[#04315D]"
                            : "bg-[#94A3B8]"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Vertical Timeline Spine */}
            <div
              className="md:hidden absolute left-5 top-6 bottom-6 w-0.5 bg-[#CBD5E1]/70 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="md:hidden absolute left-5 top-6 w-0.5 bg-gradient-to-b from-[#04315D] via-[#A21246] to-[#04315D] pointer-events-none transition-all duration-150"
              style={{ height: `${Math.round(journeyProgress * 92)}%` }}
              aria-hidden="true"
            />

            {/* 5 Alternating Left/Right Journey Cards */}
            <div className="relative z-10 flex flex-col gap-6 md:gap-12">
              {CYCLE_STEPS.map((step, index) => {
                const isCrimson = step.accent === "crimson";
                const isRight = index % 2 === 1;
                const threshold = 0.08 + index * 0.2;
                const isActive = journeyProgress >= threshold;

                return (
                  <div
                    key={step.num}
                    className={`relative pl-12 md:pl-0 flex ${
                      isRight ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    {/* Mobile Node Ring */}
                    <div
                      className={`md:hidden absolute left-5 top-7 -translate-x-1/2 w-7 h-7 rounded-full border-2 flex items-center justify-center bg-white transition-all duration-300 ${
                        isActive
                          ? isCrimson
                            ? "border-[#A21246] shadow-[0_0_12px_rgba(162,18,70,0.4)]"
                            : "border-[#04315D] shadow-[0_0_12px_rgba(4,49,93,0.35)]"
                          : "border-[#CBD5E1]"
                      }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          isActive
                            ? isCrimson
                              ? "bg-[#A21246]"
                              : "bg-[#04315D]"
                            : "bg-[#94A3B8]"
                        }`}
                      />
                    </div>

                    {/* Step Card (Left on 01/03/05, Right on 02/04) */}
                    <div
                      className={`group relative w-full md:w-[39%] bg-white border rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 shadow-xs hover:shadow-xl overflow-hidden ${
                        isActive
                          ? isCrimson
                            ? "border-[#A21246]/35 shadow-md"
                            : "border-[#04315D]/30 shadow-md"
                          : "border-[#E8E2D7]"
                      }`}
                    >
                      <div
                        className={`absolute top-0 left-0 right-0 h-1 transition-all duration-300 ${
                          isCrimson
                            ? "bg-gradient-to-r from-[#A21246] to-[#D92D65]"
                            : "bg-gradient-to-r from-[#04315D] to-[#1E5692]"
                        }`}
                      />

                      <div className="flex items-center justify-between gap-3 mb-3 pt-1">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-xs font-mono font-bold tracking-wider ${
                              isCrimson ? "text-[#A21246]" : "text-[#04315D]"
                            }`}
                          >
                            {step.num}
                          </span>
                          <span
                            className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                              isCrimson
                                ? "bg-[#A21246]/[0.06] border-[#A21246]/20 text-[#A21246]"
                                : "bg-[#04315D]/[0.06] border-[#04315D]/20 text-[#04315D]"
                            }`}
                          >
                            Step {index + 1}
                          </span>
                        </div>

                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${
                            isCrimson
                              ? "bg-[#A21246]/[0.06] border-[#A21246]/20"
                              : "bg-[#04315D]/[0.06] border-[#04315D]/20"
                          }`}
                        >
                          <CycleAnimatedIcon num={step.num} />
                        </div>
                      </div>

                      <h3 className="font-serif text-[21px] sm:text-[23px] font-bold text-[#04315D] mb-1.5 leading-snug group-hover:text-[#A21246] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-[14.5px] text-[#556987] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Feedback Loop Pill Beneath Journey */}
            <div className="mt-10 flex items-center justify-center">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#FAF8F5] border border-[#E8E2D7] text-xs font-mono text-[#04315D] shadow-2xs">
                <span className="font-bold text-[#A21246]">05. Improve</span>
                <span className="text-[#556987]">continuously feeds evidence back into</span>
                <span className="font-bold text-[#04315D]">01. Understand</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 04 — FROM REACH TO OUTCOMES (5 Impact Pillars)         */}
      {/* ============================================================== */}
      <section
        id="from-reach-to-outcomes"
        className="scroll-mt-20 py-10 sm:py-14 bg-[#FAF8F5] border-b border-[#E8E2D7]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#04315D] font-normal">
                From Reach to Outcomes
              </h2>
            </div>
            <p className="text-base text-[#475569] max-w-[58ch]">
              Five interconnected pillars that turn classroom participation into measurable, lifelong change.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 items-stretch">
            {[
              {
                title: "Gender Equity",
                explanation:
                  "Equitable access to health, financial, legal and leadership skills so adolescent girls stay in school and exercise agency.",
                examples: [
                  "3-level Life Skills for Girls curriculum (ages 13–18)",
                  "High secondary-school retention in rural cohorts",
                ],
                Icon: Scale,
                accent: "crimson" as const,
                span: "lg:col-span-2",
              },
              {
                title: "Environmental Sustainability",
                explanation:
                  "Contextual inquiry and hands-on STEM projects that connect classroom science with local ecological stewardship.",
                examples: [
                  "Student-led local water & waste audits",
                  "Low-resource experiential STEM lab investigations",
                ],
                Icon: Leaf,
                accent: "navy" as const,
                span: "lg:col-span-2",
              },
              {
                title: "Employment and Workforce Readiness",
                explanation:
                  "Practical English communication, digital fluency, and career pathways that bridge school learning with livelihoods.",
                examples: [
                  "4,000+ youth trained for workplace communication",
                  "Career Awareness Programme for Grades 8–12",
                ],
                Icon: Briefcase,
                accent: "crimson" as const,
                span: "lg:col-span-2",
              },
              {
                title: "Academic Persistence",
                explanation:
                  "Active, participatory pedagogy that replaces rote memorisation—boosting classroom confidence and examination marks.",
                examples: [
                  "90 hours of sustained learning per child annually",
                  "Improved attendance, marks and school completion",
                ],
                Icon: GraduationCap,
                accent: "navy" as const,
                span: "lg:col-span-3",
              },
              {
                title: "Agency and Self-Determination",
                explanation:
                  "WHO/UNICEF life skills embedded into everyday lessons so children question, collaborate, and act with confidence.",
                examples: [
                  "Student-led presentations & real-world problem solving",
                  "604,000+ children building voice and agency",
                ],
                Icon: Compass,
                accent: "crimson" as const,
                span: "lg:col-span-3",
              },
            ].map((pillar) => {
              const isCrimson = pillar.accent === "crimson";
              const Icon = pillar.Icon;
              return (
                <div
                  key={pillar.title}
                  className={`group relative bg-white border border-[#E8E2D7] hover:border-[#A21246]/40 rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden ${pillar.span}`}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      isCrimson ? "bg-[#A21246]" : "bg-[#04315D]"
                    }`}
                  />

                  <div>
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-4 transition-transform duration-300 group-hover:scale-105 ${
                        isCrimson
                          ? "bg-[#A21246]/[0.07] border-[#A21246]/20 text-[#A21246]"
                          : "bg-[#04315D]/[0.07] border-[#04315D]/20 text-[#04315D]"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="font-serif text-[21px] sm:text-[22px] font-bold text-[#04315D] leading-snug mb-2 group-hover:text-[#A21246] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-[14.5px] text-[#556987] leading-relaxed mb-5">
                      {pillar.explanation}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F1EBE1]">
                    <span
                      className={`text-xs font-mono uppercase tracking-wider font-bold block mb-2 ${
                        isCrimson ? "text-[#A21246]" : "text-[#04315D]"
                      }`}
                    >
                      Examples in Action
                    </span>
                    <ul className="space-y-1.5">
                      {pillar.examples.map((example) => (
                        <li
                          key={example}
                          className="flex items-start gap-2 text-[13.5px] text-[#334155] leading-snug"
                        >
                          <span
                            className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                              isCrimson ? "bg-[#A21246]" : "bg-[#04315D]"
                            }`}
                          />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 05 — CAPITAL EFFICIENCY & METHODOLOGY                  */}
      {/* ============================================================== */}
      <section
        id="capital-efficiency"
        className="scroll-mt-20 py-10 sm:py-14 bg-white border-b border-[#E8E2D7]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#04315D] font-normal">
                Capital Efficiency
              </h2>
            </div>
            <p className="text-base text-[#475569] max-w-[58ch]">
              Shared curriculum R&amp;D, educator training, and partner distribution allow philanthropic capital to compound across classrooms.
            </p>
          </div>

          {/* Simple Visual Capital Efficiency Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-6">
            <div className="bg-white border border-[#E8E2D7] rounded-2xl p-5 sm:p-6 shadow-xs">
              <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#04315D] block mb-2">
                Capital Deployed
              </span>
              <div className="font-serif text-[34px] sm:text-[38px] font-bold text-[#04315D] leading-none mb-2">
                $450K
              </div>
              <p className="text-[13.5px] text-[#556987] leading-snug">
                Cumulative investment into shared research, educator capacity &amp; delivery
              </p>
            </div>

            <div className="bg-white border border-[#E8E2D7] rounded-2xl p-5 sm:p-6 shadow-xs">
              <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#A21246] block mb-2">
                Cost per Learner
              </span>
              <div className="font-serif text-[34px] sm:text-[38px] font-bold text-[#A21246] leading-none mb-2">
                ~$0.75
              </div>
              <p className="text-[13.5px] text-[#556987] leading-snug">
                Total capital deployed per child reached across all programmes
              </p>
            </div>

            <div className="bg-[#04315D] text-white rounded-2xl p-5 sm:p-6 shadow-md">
              <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#FBCFE8] block mb-2">
                Cost per Session Hour
              </span>
              <div className="font-serif text-[34px] sm:text-[38px] font-bold text-white leading-none mb-2">
                &lt;1¢
              </div>
              <p className="text-[13.5px] text-white/80 leading-snug">
                Operational cost per learner-hour delivered across the ecosystem
              </p>
            </div>
          </div>

          {/* Methodology & Disclaimer Box */}
          <div className="bg-white border border-[#E8E2D7] rounded-2xl p-5 sm:p-6 shadow-2xs">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#04315D]/[0.07] text-[#04315D] flex items-center justify-center shrink-0 mt-0.5">
                <Info className="w-4 h-4" />
              </div>
              <div className="space-y-2 text-[14px] text-[#475569] leading-relaxed max-w-[75ch]">
                <p>
                  <strong className="text-[#04315D] font-semibold">Methodology:</strong>{" "}
                  Unit-cost ratios are derived by dividing cumulative programme and ecosystem capital deployed ($450,000) by total children reached (604,000+) and estimated annual learner-hours (~54 million at 90 hours per learner per year, within an observed 48–72 million range).
                </p>
                <p>
                  <strong className="text-[#A21246] font-semibold">Disclaimer:</strong>{" "}
                  These metrics reflect operational cost-efficiency in educational programme delivery. They are not financial returns, investment yields, or a formal Social Return on Investment (SROI) valuation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 06 — THE NEXT STAGE (With Animated Milestone Track)    */}
      {/* ============================================================== */}
      <section
        id="next-stage"
        className="scroll-mt-20 py-10 sm:py-14 bg-[#FAF8F5] border-b border-[#E8E2D7]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-serif text-[30px] sm:text-[38px] lg:text-[42px] font-bold text-[#04315D] tracking-tight leading-[1.12] mb-4">
                From 604,000 to the Next Million
              </h2>

              <p className="text-sm sm:text-[15px] text-[#556987] leading-relaxed mb-5">
                Extending our proven learning model through technology, partnerships, and new delivery channels to reach underserved communities at scale.
              </p>

              {/* Animated Scale Milestone Track */}
              <div className="bg-white border border-[#E8E2D7] rounded-2xl p-4 sm:p-5 mb-6 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                  <span className="text-[#A21246] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#A21246] animate-ping" />
                    604,000+ Achieved
                  </span>
                  <span className="text-[#04315D]">1,000,000+ Target</span>
                </div>
                <div className="w-full h-2.5 bg-[#F1EBE1] rounded-full overflow-hidden">
                  <div className="h-full w-[60.4%] bg-gradient-to-r from-[#04315D] to-[#A21246] rounded-full" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="bg-white border border-[#E8E2D7] rounded-2xl p-4">
                  <div className="text-xs font-mono font-bold tracking-wider text-[#A21246] uppercase mb-0.5">
                    Scale
                  </div>
                  <div className="text-[14.5px] font-semibold text-[#04315D]">
                    More learners.
                  </div>
                </div>

                <div className="bg-white border border-[#E8E2D7] rounded-2xl p-4">
                  <div className="text-xs font-mono font-bold tracking-wider text-[#04315D] uppercase mb-0.5">
                    Depth
                  </div>
                  <div className="text-[14.5px] font-semibold text-[#04315D]">
                    More learning.
                  </div>
                </div>

                <div className="bg-white border border-[#E8E2D7] rounded-2xl p-4">
                  <div className="text-xs font-mono font-bold tracking-wider text-[#A21246] uppercase mb-0.5">
                    Outcomes
                  </div>
                  <div className="text-[14.5px] font-semibold text-[#04315D]">
                    More opportunity.
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href="/csr-support"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#A21246] hover:bg-[#850E38] text-white text-[14px] font-medium transition-all shadow-sm hover:shadow-md group"
                >
                  <span>Partner with Ignis</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[580px] rounded-2xl overflow-hidden border border-[#E8E2D7] shadow-sm bg-white p-2.5">
                <Image
                  src="/images/illustrations/home/metric-capacity.jpg"
                  alt="Watercolor illustration of educators and teachers trained by Ignis"
                  width={800}
                  height={600}
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
