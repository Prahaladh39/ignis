"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import IndiaVectorMap from "./IndiaVectorMap";

interface CounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

function StatCounter({ target, suffix = "" }: CounterProps) {
  return (
    <span className="inline-flex items-baseline">
      <span className="tabular-nums">{target.toLocaleString()}</span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

export default function MetricsSection() {
  const [selectedState, setSelectedState] = useState<string | null>(null);

  const proofPoints = [
    {
      value: 604000,
      suffix: "+",
      label: "Children reached across India",
      sublabel: "404,000+ direct & ~200,000 via partners",
      tag: "Children Reached",
      illustration: "/images/illustrations/home/metric-direct.jpg",
      accentBar: "bg-[#A21246]",
    },
    {
      value: 1500,
      suffix: "+",
      label: "Partner schools & organisations",
      sublabel: "NGOs, CSR foundations & school systems",
      tag: "Partners",
      illustration: "/images/illustrations/home/metric-partners.jpg",
      accentBar: "bg-[#107C68]",
    },
    {
      value: 12000,
      suffix: "+",
      label: "Educators & teachers trained",
      sublabel: "Participatory classroom facilitation",
      tag: "Educators",
      illustration: "/images/illustrations/home/metric-capacity.jpg",
      accentBar: "bg-[#04315D]",
    },
  ];

  return (
    <section
      id="metrics-reach"
      className="relative w-full bg-white border-b border-[#E8E2D7] py-8 sm:py-10 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column: Heading directly above cards + 3 Metric Cards (7 cols) */}
          <div className="lg:col-span-7 w-full flex flex-col">
            {/* Title directly on top of the cards row */}
            <div className="mb-3.5 sm:mb-4">
              <h2 className="font-serif text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.12] tracking-[-0.02em] text-[#04315D] font-normal">
                Proven Impact Across Classrooms
              </h2>
            </div>

            {/* 3 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-4.5">
            {proofPoints.map((point, index) => (
                <div
                  key={index}
                  className="bg-[#FAF8F5] border border-[#E8E2D7] rounded-2xl p-5 sm:p-5.5 flex flex-col justify-between shadow-2xs hover:shadow-md hover:border-[#A21246]/40 transition-all duration-200 group"
                >
                  <div>
                    {/* Top row: Tag + Spot Watercolor Illustration */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[#64748B] bg-white px-2.5 py-0.5 rounded-full border border-[#E8E2D7]">
                        {point.tag}
                      </span>
                    </div>

                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-3.5 bg-[#FAF8F5]">
                      <Image
                        src={point.illustration}
                        alt={point.label}
                        fill
                        sizes="(max-width: 640px) 90vw, 240px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Animated Number */}
                    <div className="font-serif text-[36px] sm:text-[34px] lg:text-[38px] font-bold text-[#04315D] tracking-tight leading-none mb-2.5">
                      <StatCounter target={point.value} suffix={point.suffix} />
                    </div>

                    {/* Metric Label */}
                    <div className="text-base font-semibold text-[#04315D] leading-snug mb-3">
                      {point.label}
                    </div>
                  </div>

                  {/* Bottom: Accent timeline/progress bar & Darkened Sublabel */}
                  <div className="pt-3 border-t border-[#E8E2D7]">
                    <div className="text-[12.5px] text-[#1E293B] font-medium leading-tight">
                      {point.sublabel}
                    </div>
                    {/* Increased thickness of timeline/progress line */}
                    <div className="w-full h-1.5 bg-[#E8E2D7] rounded-full overflow-hidden mt-3">
                      <div className={`h-full ${point.accentBar} w-12 group-hover:w-24 transition-all duration-300 rounded-full`} />
                    </div>
                  </div>
                </div>
            ))}
            </div>
          </div>

          {/* Right Column: India Vector Map Graphic (5 cols, larger comfortable scale) */}
          <div className="lg:col-span-5 w-full flex justify-center items-center overflow-hidden">
            <div className="w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[370px] lg:max-w-[420px] mx-auto flex justify-center items-center">
              <IndiaVectorMap
                selectedState={selectedState}
                onSelectState={setSelectedState}
                autoPlay={true}
                className="w-full"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
