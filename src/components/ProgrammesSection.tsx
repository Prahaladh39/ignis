"use client";

import ProgrammeSummaryCard, { ProgrammeCardItem } from "./ProgrammeSummaryCard";
import { PROGRAMMES_DATA } from "@/data/programmes";

const PROG_META: Record<string, { image: string; oneLiner: string }> = {
  "life-skills-english": {
    image: "/images/illustrations/programmes/school-elsl-v2.jpg",
    oneLiner: "Contextual English & everyday life skills for school learners.",
  },
  "life-skills-science-maths": {
    image: "/images/illustrations/programmes/school-stem-v2.jpg",
    oneLiner: "Hands-on inquiry, observation & problem-solving for students.",
  },
  "teacher-development": {
    image: "/images/illustrations/programmes/csr-teachers-v3.jpg",
    oneLiner: "Ongoing classroom coaching & pedagogy support for educators.",
  },
  "learning-systems": {
    image: "/images/illustrations/programmes/csr-research-v3.jpg",
    oneLiner: "Locally grounded curricula & tools for NGOs and school systems.",
  },
};

export default function ProgrammesSection() {
  const items: ProgrammeCardItem[] = PROGRAMMES_DATA.map((prog) => ({
    id: prog.slug,
    title: prog.title,
    summary: PROG_META[prog.slug]?.oneLiner || prog.description,
    image: PROG_META[prog.slug]?.image || "/images/illustrations/home/prog-english.jpg",
    href: `/programmes/${prog.slug}`,
    linkLabel: "Learn more",
    accentColor: prog.brandColor,
  }));

  return (
    <section
      id="programmes"
      className="relative w-full bg-[#FAF8F5] border-b border-[#E8E2D7] pt-10 sm:pt-14 pb-10 sm:pb-14 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <h2 className="font-serif text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.12] tracking-[-0.02em] text-[#04315D] font-normal">
            What We Build
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {items.map((item) => (
            <ProgrammeSummaryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
