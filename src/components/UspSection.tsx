"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles, CheckCircle2 } from "lucide-react";

export default function UspSection() {
  const [activeSubject, setActiveSubject] = useState<string | null>(null);

  const capabilities = [
    "Agency",
    "Confidence",
    "Decision-making",
    "Empathy",
    "Problem-solving",
    "Communication",
  ];

  const pillars = {
    age: {
      name: "Age-Appropriate",
      focus: "Scaffolded for cognitive & emotional readiness at each growth stage",
      detail: "Aligning learning materials with children's developmental milestones and maturity levels.",
    },
    cultural: {
      name: "Culturally Relevant",
      focus: "Rooted in local dialects, community stories & lived realities",
      detail: "Grounding concepts in familiar local contexts so students connect learning to their lives.",
    },
    tarl: {
      name: "TaRL (Teaching at the Right Level)",
      focus: "Grouping by actual competency rather than age or grade",
      detail: "Instruction tailored to what the student knows today, closing foundational learning gaps.",
    },
    personalised: {
      name: "Personalised",
      focus: "Individual pacing, self-expression & tailored student agency",
      detail: "Enabling every child to build voice, critical inquiry, and confidence at their own pace.",
    },
  };

  return (
    <section
      id="ignis-difference"
      className="relative w-full bg-[#FFFFFF] border-b border-[#E8E2D7] py-10 sm:py-14 lg:py-16 overflow-hidden"
    >
      
      {/* Ambient background warmth */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F8F5EF] rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#A21246]/5 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
          
          {/* Left Column: Client Narrative & Editorial Rationale */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <div>
              {/* Headline (Upright in one colour) */}
              <h2 className="font-serif text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#04315D] font-normal mb-4">
                Meeting Every Learner Where They Are. Building Agency for Life.
              </h2>

              {/* Narrative Paragraphs */}
              <div className="space-y-3.5 text-base leading-relaxed text-[#475569] max-w-[72ch] font-normal mb-6">
                <p>
                  Every classroom in India holds diverse developmental needs and living contexts. True capability is not built through one-size-fits-all textbooks, but through pedagogy grounded in the learner&apos;s reality.
                </p>
                <p>
                  The Ignis Difference integrates foundational life skills into everyday classroom learning through four core pillars:
                </p>
              </div>

              {/* 4 Core Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                {/* 1. Age-Appropriate */}
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2D7] hover:border-[#107C68]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#107C68]" />
                    <h3 className="font-serif font-bold text-[16px] text-[#04315D]">Age-Appropriate</h3>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Designed to align seamlessly with children&apos;s cognitive, socio-emotional, and physical growth stages.
                  </p>
                </div>

                {/* 2. Culturally Relevant */}
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2D7] hover:border-[#04315D]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#04315D]" />
                    <h3 className="font-serif font-bold text-[16px] text-[#04315D]">Culturally Relevant</h3>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Rooted in local contexts, regional stories, community lived experiences, and familiar daily realities.
                  </p>
                </div>

                {/* 3. TaRL */}
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2D7] hover:border-[#04315D]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#04315D]" />
                    <h3 className="font-serif font-bold text-[16px] text-[#04315D]">
                      TaRL <span className="text-xs font-normal text-[#475569] font-sans">(Teaching at the Right Level)</span>
                    </h3>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Grouping by actual current learning competency rather than age or grade, eliminating learning deficits.
                  </p>
                </div>

                {/* 4. Personalised */}
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2D7] hover:border-[#9E1A47]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#9E1A47]" />
                    <h3 className="font-serif font-bold text-[16px] text-[#04315D]">Personalised</h3>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Tailored pacing, formative scaffolding, and interactive activities that empower each child to discover their voice.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote / Punchline Box (Flattened without thick left bar) */}
            <div className="relative bg-[#F8F5EF] border border-[#E8E2D7] rounded-xl p-4 sm:p-5 max-w-[72ch]">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#AF1B49] shrink-0 mt-0.5" />
                <div>
                  <p className="text-base leading-[1.6] text-[#1E293B] font-serif">
                    “By teaching at the right level with culturally rooted and age-appropriate content, every child receives personalised pathways to build lasting confidence and real-world agency.”
                  </p>
                  <span className="block mt-2 text-xs font-bold tracking-wider uppercase text-[#475569]">
                    The Ignis Pedagogical Framework
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Watercolor Classroom Illustration (Single Framework on Home) */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="w-full max-w-[480px] bg-[#FAF8F5] border border-[#E8E2D7] rounded-2xl p-3 sm:p-4 shadow-sm overflow-hidden">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF8F5]">
                <Image
                  src="/images/illustrations/home/usp-blueprint.jpg"
                  alt="Teacher and student exploring light and shadow in an Ignis classroom"
                  fill
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
