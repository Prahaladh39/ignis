"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function LearningModelSection() {
  const steps = [
    {
      name: "Understand",
      illustration: "/images/illustrations/home/step-understand.jpg",
      topBar: "bg-[#0284C7]",
      numColor: "text-[#0284C7]",
      num: "01",
    },
    {
      name: "Explore",
      illustration: "/images/illustrations/home/step-explore.jpg",
      topBar: "bg-[#10B981]",
      numColor: "text-[#10B981]",
      num: "02",
    },
    {
      name: "Discuss",
      illustration: "/images/illustrations/home/step-discuss.jpg",
      topBar: "bg-[#8B5CF6]",
      numColor: "text-[#8B5CF6]",
      num: "03",
    },
    {
      name: "Apply",
      illustration: "/images/illustrations/home/step-apply.jpg",
      topBar: "bg-[#F59E0B]",
      numColor: "text-[#F59E0B]",
      num: "04",
    },
    {
      name: "Reflect",
      illustration: "/images/illustrations/home/step-reflect.jpg",
      topBar: "bg-[#06B6D4]",
      numColor: "text-[#06B6D4]",
      num: "05",
    },
    {
      name: "Act",
      illustration: "/images/illustrations/home/step-act.jpg",
      topBar: "bg-[#EC4899]",
      numColor: "text-[#EC4899]",
      num: "06",
    },
  ];

  return (
    <section
      id="model"
      className="relative w-full border-b border-[#E2E8F0] py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Watercolor Paper Wash Background */}
      <div className="absolute inset-0 z-0 bg-[#FAF8F5]">
        <Image
          src="/images/illustrations/home/learning-model-bg.jpg"
          alt="Soft watercolor background of students reading together"
          fill
          priority
          sizes="100vw"
          className="object-cover object-left opacity-80"
        />
        <div className="absolute inset-0 bg-[#FAF8F5]/45" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16">
        
        {/* Top Header & Editorial Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-start mb-10 sm:mb-12 lg:mb-16">
          
          {/* Left: Main Heading */}
          <div className="lg:col-span-7 bg-white/95 p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#E8E2D7] shadow-xs">
            <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.15] tracking-[-0.02em] text-[#04315D] font-normal">
              From Knowledge to Capability
            </h2>
          </div>

          {/* Right: Explanatory Paragraphs */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4 bg-white/95 p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#E8E2D7] shadow-xs lg:mt-0">
            <p className="text-[15px] sm:text-[16px] text-[#475569] leading-[1.65] font-normal">
              Ignis programmes use stories, activities, experiments, projects, discussion and reflection to move learners beyond remembering information.
            </p>
            <p className="text-[15px] sm:text-[16px] text-[#04315D] font-medium leading-[1.65]">
              Learners practise using knowledge in situations that connect with their own lives, communities and aspirations.
            </p>
          </div>

        </div>

        {/* Horizontal Six-Step Progression Cards Overlaid */}
        <div className="relative">
          
          {/* Colorful flow track behind cards on desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[5%] right-[5%] h-[3px] bg-gradient-to-r from-[#0284C7] via-[#F59E0B] to-[#EC4899] rounded-full opacity-60 -z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-4 lg:gap-5 relative z-10">
            {steps.map((step, idx) => (
                <div
                  key={step.name}
                  className="bg-white/95 hover:bg-white backdrop-blur-md border border-[#E8E2D7] hover:border-[#04315D]/30 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4.5 lg:p-5 flex flex-col justify-between transition-all duration-200 group shadow-[0_8px_25px_rgba(4,49,93,0.08)] hover:shadow-[0_12px_35px_rgba(4,49,93,0.14)] hover:-translate-y-1 relative overflow-hidden"
                >
                  {/* Colorful Top Accent Stripe */}
                  <div className={`absolute top-0 left-0 right-0 h-[4px] ${step.topBar}`} />

                  {/* Top: Number & Flow Arrow */}
                  <div className="flex items-center justify-between mb-2 pt-1">
                    <span className={`text-[12px] font-mono font-bold ${step.numColor} tracking-wider`}>
                      {step.num}
                    </span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-slate-400 hidden lg:block group-hover:text-slate-700 group-hover:translate-x-0.5 transition-all" />
                    )}
                  </div>

                  {/* Spot Watercolor Vignette */}
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white my-1.5">
                    <Image
                      src={step.illustration}
                      alt={step.name}
                      fill
                      sizes="(max-width: 640px) 45vw, 180px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Step Name */}
                  <div className="mt-2">
                    <h3 className="font-serif text-[16px] min-[380px]:text-[18px] sm:text-[19px] lg:text-[20px] font-bold text-[#04315D] tracking-tight leading-tight group-hover:text-[#A21246] transition-colors">
                      {step.name}
                    </h3>
                  </div>
                </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
