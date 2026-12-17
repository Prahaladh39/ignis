import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCta from "@/components/FloatingCta";
import PartnersMarquee from "@/components/PartnersMarquee";
import IgnisInMediaMarquee from "@/components/IgnisInMediaMarquee";
import Link from "next/link";
import Image from "next/image";
import { getCsrPageData } from "@/sanity/lib/queries";
import { Sparkles, BookOpen, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "CSR Support & Partnerships | Ignis Careers",
  description:
    "Partner with Ignis through Corporate Social Responsibility (CSR) initiatives to build foundational life skills, language proficiency, and student agency across underserved communities in India.",
};

export default async function CsrSupportPage() {
  const csrData = await getCsrPageData();

  const heroTitle = csrData?.heroTitle || "High-Impact CSR Collaborations";
  const heroSubtitle =
    csrData?.heroSubtitle ||
    "Co-create sustainable, measurable impact in government and affordable private schools. Ignis aligns with your CSR mandates in education, life skills, and teacher capacity building.";

  const csrProgrammes = [
    {
      id: "fellows",
      title: "Rural Teacher Fellows Programme",
      summary: "1–2 year community teaching fellowships embedded in rural government schools.",
      audience: "Rural government schools & local community fellows",
      impact: "26,000+ children reached across 88+ schools",
      image: "/images/illustrations/programmes/csr-fellows-v3.jpg",
      href: "/#work-with-us",
      linkLabel: "Explore Fellowship",
      accentColor: "#A21246",
    },
    {
      id: "research",
      title: "Research and Capacity Building",
      summary: "Field surveys, curriculum design, and training for partner organisations.",
      audience: "NGOs, foundations & state education systems",
      impact: "200,000+ children reached through partners",
      image: "/images/illustrations/programmes/csr-research-v3.jpg",
      href: "/programmes/learning-systems",
      linkLabel: "Explore Research",
      accentColor: "#04315D",
    },
    {
      id: "girls",
      title: "Life Skills for Girls",
      summary: "3-level health, financial, and legal rights curriculum for adolescent girls.",
      audience: "Adolescent girls aged 13–18 (urban & rural)",
      impact: "3 structured levels supporting school retention & agency",
      image: "/images/illustrations/programmes/csr-girls-v3.jpg",
      href: "/#work-with-us",
      linkLabel: "Explore Girls' Programme",
      accentColor: "#A21246",
    },
    {
      id: "youth",
      title: "Employment Enhancement Programme for Youth",
      summary: "English communication and workplace readiness training for college youth.",
      audience: "College students & recent graduates entering the workforce",
      impact: "4,000+ youth trained for workplace communication",
      image: "/images/illustrations/programmes/csr-youth-v3.jpg",
      href: "/#work-with-us",
      linkLabel: "Explore Youth Programme",
      accentColor: "#04315D",
    },
    {
      id: "teachers",
      title: "Teacher Training for Participatory Learning",
      summary: "Activity-based and hybrid pedagogy workshops for school educators.",
      audience: "School teachers & institutional educators",
      impact: "12,000+ teachers trained across 1,500+ schools",
      image: "/images/illustrations/programmes/csr-teachers-v3.jpg",
      href: "/programmes/teacher-development",
      linkLabel: "Explore Teacher Training",
      accentColor: "#A21246",
    },
  ];
  const partnershipCategories = [
    {
      id: "ngos-foundations",
      title: "NGOs and Foundations",
      description: "Programme design and implementation for underserved learners.",
      image: "/images/illustrations/home/audience-ngos.jpg",
      href: "#partnership-programmes",
      ctaLabel: "Explore NGO Partnerships",
      cardBg: "bg-white border-[#E8E2D7] hover:border-[#A21246]/40",
      accentColor: "#A21246",
      ctaClass: "bg-[#A21246] hover:bg-[#850D37] text-white",
    },
    {
      id: "government-systems",
      title: "Government and Education Systems",
      description: "Scalable learning models for teachers, schools and communities.",
      image: "/images/illustrations/programmes/csr-fellows-v3.jpg",
      href: "#partnership-programmes",
      ctaLabel: "Explore System Models",
      cardBg: "bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#04315D]/40",
      accentColor: "#04315D",
      ctaClass: "bg-[#04315D] hover:bg-[#032344] text-white",
    },
    {
      id: "csr-funders",
      title: "CSR Partners and Funders",
      description: "Support for educational programmes and measurable social impact.",
      image: "/images/illustrations/home/audience-funders.jpg",
      href: "#partnership-programmes",
      ctaLabel: "Explore CSR & Impact",
      cardBg: "bg-[#FDF7F9] border-[#F0D9E2] hover:border-[#A21246]/40",
      accentColor: "#850D37",
      ctaClass: "bg-[#850D37] hover:bg-[#6D0A2D] text-white",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F5EF] flex flex-col">
      {/* Header Navigation */}
      <Navbar />

      {/* Hero Intro for CSR Support */}
      <section className="relative pt-8 pb-10 lg:pt-12 lg:pb-14 bg-[#F8F5EF] border-b border-[#E8E2D7] overflow-hidden">

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 text-center max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A21246]/10 border border-[#A21246]/20 text-xs font-semibold tracking-wider text-[#A21246] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NGOs, Foundations &amp; Governments</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#04315D] font-normal tracking-tight leading-[1.15] mb-6">
            {heroTitle}
          </h1>

          <p className="text-base sm:text-[17px] text-[#556987] font-normal leading-relaxed max-w-2xl mx-auto mb-9">
            {heroSubtitle}
          </p>

          {/* Prominent Action Buttons: Explore Programmes & Collaborate With Us */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/programmes"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#A21246] hover:bg-[#850D37] text-white text-[15px] font-semibold transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Explore Our Programmes</span>
              <BookOpen className="w-4 h-4" />
            </Link>

            <Link
              href="/#work-with-us"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#04315D] border border-[#E8E2D7] hover:border-[#04315D]/30 text-[15px] font-semibold transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Collaborate With Us</span>
              <ArrowRight className="w-4 h-4 text-[#A21246]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Three Visually Distinct Partnership Categories */}
      <section className="py-10 sm:py-14 bg-white border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] text-[#04315D] font-normal tracking-tight leading-tight mb-2">
              How We Partner With Organisations
            </h2>
            <p className="text-base text-[#556987] leading-relaxed">
              Select the partnership model aligned with your mission, schools, or social impact goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {partnershipCategories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className={`group relative flex flex-col justify-between rounded-2xl border p-5 sm:p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden ${category.cardBg}`}
              >
                <div
                  className="absolute top-0 left-6 right-6 h-1 rounded-b-full transition-all group-hover:left-3 group-hover:right-3"
                  style={{ backgroundColor: category.accentColor }}
                />

                <div>
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white mb-4 border border-[#E8E2D7]/80">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 400px"
                      className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <h3 className="font-serif text-[21px] sm:text-[22px] font-bold text-[#04315D] leading-snug mb-2 group-hover:text-[#A21246] transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-[15px] text-[#556987] leading-relaxed mb-5">
                    {category.description}
                  </p>
                </div>

                <div
                  className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-[14px] font-semibold transition-colors ${category.ctaClass}`}
                >
                  <span>{category.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Programme Catalogue (5 CSR Programmes) */}
      <section id="partnership-programmes" className="scroll-mt-24 py-10 sm:py-14 bg-[#FAF8F5] border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#A21246] block mb-1.5">
              CSR Programme Catalogue
            </span>
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] text-[#04315D] font-normal tracking-tight leading-tight">
              Partnership Programmes at a Glance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {csrProgrammes.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group relative h-full flex flex-col justify-between rounded-2xl border border-[#E8E2D7] bg-white p-5 sm:p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#A21246]/40 transition-all duration-300 overflow-hidden"
              >
                <div
                  className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full transition-all group-hover:left-2 group-hover:right-2"
                  style={{ backgroundColor: item.accentColor }}
                />

                <div>
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF8F5] mb-4 border border-[#E8E2D7]/60">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 420px"
                      className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <h3 className="font-serif text-[20px] sm:text-[21px] font-bold text-[#04315D] leading-snug mb-2 group-hover:text-[#A21246] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[14.5px] text-[#556987] leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  <dl className="space-y-2 pt-3 border-t border-[#F1EBE1] mb-4 text-[13.5px]">
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-mono uppercase tracking-wider font-semibold text-[#64748B]">
                        Target Audience
                      </dt>
                      <dd className="text-[#04315D] font-medium leading-snug">
                        {item.audience}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-mono uppercase tracking-wider font-semibold text-[#64748B]">
                        Verified Impact
                      </dt>
                      <dd className="font-semibold leading-snug" style={{ color: item.accentColor }}>
                        {item.impact}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div
                  className="pt-3 border-t border-[#F1EBE1] flex items-center justify-between text-[14px] font-semibold"
                  style={{ color: item.accentColor }}
                >
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: Our Partners (Marquee Scroller) */}
      <PartnersMarquee showBadge={false} heading="Our Partners" />

      {/* Section 2: Ignis in Media (Marquee Scroller) */}
      <IgnisInMediaMarquee />

      {/* Floating CTA for Mobile */}
      <FloatingCta />

      {/* Footer */}
      <Footer />
    </main>
  );
}
