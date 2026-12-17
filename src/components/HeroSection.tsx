import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomePageData } from "@/sanity/lib/queries";

export default function HeroSection({ heroData }: { heroData?: HomePageData } = {}) {
  const badge = heroData?.heroBadge || "Partnering With Non-Profits, CSRs & Schools";
  const headline = heroData?.heroHeadline || "Learning that gives young people the confidence to act.";
  const leadText =
    heroData?.heroLeadText ||
    "Ignis Careers integrates Life Skills into everyday learning — partnering with schools, NGOs, CSR foundations and governments to build confidence, voice and real-world agency in underserved children.";
  const ctaText = heroData?.heroPrimaryCtaText || "Partner with Ignis";
  const ctaLink = heroData?.heroPrimaryCtaLink || "#work-with-us";
  return (
    <section className="relative w-full bg-[#F8F5EF] border-b border-[#E2DDD5] overflow-hidden flex flex-col">
      
      {/* Top Hero Content Area (Balanced 2-Column Editorial Layout: Text Left, Large Uncropped Illustration Right) */}
      <div className="relative w-full flex-1">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-6 sm:py-10 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
            <div className="lg:col-span-5 w-full flex flex-col justify-center">
            
            {/* Editorial Headline */}
            <h1 className="font-serif text-[36px] sm:text-[44px] md:text-[50px] lg:text-[48px] xl:text-[54px] leading-[1.3] tracking-[-0.02em] text-[#04315D] font-normal mb-5 sm:mb-6">
              {headline}
            </h1>

            {/* Sub-head Paragraph */}
            <p className="text-base leading-relaxed text-[#4A5568] max-w-[70ch] font-normal mb-8 sm:mb-9 whitespace-pre-line">
              {leadText}
            </p>

            {/* Two Prominent CTAs: Explore Our Programmes & Partner with Ignis */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-8">
              <Link
                href="#programmes"
                className="inline-flex items-center justify-center gap-2.5 bg-[#A21246] hover:bg-[#860E3A] text-white text-[15px] font-semibold px-7 sm:px-8 py-3.5 rounded-xl shadow-md shadow-[#A21246]/15 hover:shadow-lg hover:shadow-[#A21246]/25 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore Our Programmes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={ctaLink}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#04315D] border border-[#E2DDD5] hover:border-[#A21246]/40 text-[15px] font-semibold transition-all duration-200"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 text-[#A21246]" />
              </Link>
            </div>

            {/* Overlapping Avatar Stack & Impact Proof (Mobile S & M Optimized) */}
            <div className="pt-5 border-t border-[#E8E2D7]/80 flex items-center gap-3 sm:gap-3.5">
              {/* Overlapping circular partner logos */}
              <div className="flex items-center -space-x-2.5 shrink-0 py-0.5">
                <div
                  title="Educate Girls"
                  className="inline-block w-9 h-9 xs:w-10 xs:h-10 sm:w-[42px] sm:h-[42px] rounded-full ring-2 ring-black/25 border border-black/15 bg-white shadow-xs overflow-hidden relative"
                >
                  <Image
                    src="/images/partners/Picture2.png"
                    alt="Educate Girls"
                    fill
                    sizes="42px"
                    className="object-contain p-1"
                  />
                </div>

                <div
                  title="eVidyaloka"
                  className="inline-block w-9 h-9 xs:w-10 xs:h-10 sm:w-[42px] sm:h-[42px] rounded-full ring-2 ring-black/25 border border-black/15 bg-white shadow-xs overflow-hidden relative"
                >
                  <Image
                    src="/images/partners/Picture1.png"
                    alt="eVidyaloka"
                    fill
                    sizes="42px"
                    className="object-contain p-1"
                  />
                </div>

                <div
                  title="Deshpande Foundation"
                  className="inline-block w-9 h-9 xs:w-10 xs:h-10 sm:w-[42px] sm:h-[42px] rounded-full ring-2 ring-black/25 border border-black/15 bg-white shadow-xs overflow-hidden relative"
                >
                  <Image
                    src="/images/partners/ab-3-1.jpg"
                    alt="Deshpande Foundation"
                    fill
                    sizes="42px"
                    className="object-contain p-1"
                  />
                </div>

                <div
                  title="Acumen"
                  className="inline-block w-9 h-9 xs:w-10 xs:h-10 sm:w-[42px] sm:h-[42px] rounded-full ring-2 ring-black/25 border border-black/15 bg-white shadow-xs overflow-hidden relative"
                >
                  <Image
                    src="/images/partners/ab-1-3.jpg"
                    alt="Acumen"
                    fill
                    sizes="42px"
                    className="object-contain p-1"
                  />
                </div>

                <div
                  title="AP Skill Development"
                  className="inline-block w-9 h-9 xs:w-10 xs:h-10 sm:w-[42px] sm:h-[42px] rounded-full ring-2 ring-black/25 border border-black/15 bg-white shadow-xs overflow-hidden relative"
                >
                  <Image
                    src="/images/partners/ab-2-1.jpg"
                    alt="APSSDC"
                    fill
                    sizes="42px"
                    className="object-contain p-1"
                  />
                </div>
              </div>

              {/* Text highlighting non-profit partnerships - clean responsive stack */}
              <div className="flex-1 min-w-0 text-[12.5px] xs:text-[13px] sm:text-[14px] leading-[1.3] text-[#04315D]">
                <span className="font-bold text-[#A21246] block xs:inline">
                  Partnered with leading{" "}
                </span>
                <span className="font-semibold text-[#04315D]">
                  non-profit organisations across India
                </span>
              </div>
            </div>
          </div>

            {/* Right Column: Large Full Uncropped Watercolor & Ink Illustration (All Viewports) */}
            <div className="lg:col-span-7 w-full flex items-center justify-center lg:-mr-6 xl:-mr-10">
              <div className="w-full relative aspect-[1062/756] rounded-2xl overflow-hidden bg-[#F8F5EF]">
                <Image
                  src="/images/illustrations/home/hero-illustration-v2.jpg"
                  alt="Watercolor illustration of Ignis learners actively engaged in participatory learning"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain object-center"
                />
              </div>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}