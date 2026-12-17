import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAboutPageData } from "@/sanity/lib/queries";
import {
  Building2,
  GraduationCap,
  HeartHandshake,
  Smartphone,
  BookOpen,
  Leaf,
  Globe2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Ignis Careers",
  description:
    "Learn about Ignis Careers: Vision & Mission, Our Priorities, and Our Story.",
};

export default async function AboutPage() {
  const aboutData = await getAboutPageData();

  const visionHeading = aboutData?.visionHeading || "Our Vision";
  const visionText =
    aboutData?.visionText ||
    "To reduce social inequality through quality and purposeful education by transforming the teaching and learning processes.";
  const missionHeading = aboutData?.missionHeading || "Our Mission";
  const missionPoint1 =
    aboutData?.missionPoint1 ||
    "Break away from rote learning and passive teaching practices and set a culture of active and collaborative learning";
  const missionPoint2 =
    aboutData?.missionPoint2 ||
    "We reach and empower school leaders, teachers and children in socially disadvantaged communities to understand their need and communicate the benefits for improving the quality of education.";
  const missionPoint3 =
    aboutData?.missionPoint3 ||
    "We design innovative, affordable and culturally relevant English and Life Skills programmes for the disadvantaged communities delivered through experiential and joyful learning approach.";

  const problemTitle = aboutData?.problemTitle || "The Problem";
  const problemText1 =
    aboutData?.problemText1 ||
    "The current education system only prepares students for examinations but deprives them of essential life skills. They are taught by rote and are very rarely given the opportunity to overcome real-life challenges using what they have learnt.";
  const problemText2 =
    aboutData?.problemText2 ||
    "The lack of life skills deprives them of the ability to make informed decisions and also drastically decreases their ability to understand and process information, thus contributing to their unemployability.";

  const solutionTitle = aboutData?.solutionTitle || "The Solution";
  const solutionText1 =
    aboutData?.solutionText1 ||
    "After four years of intensive research in the villages of India, we’ve come up with an English and Life Skills curriculum. We nurture a culture of learning by promoting joyful learning. The English and Life Skills curriculum enables them to read, write, listen and communicate with ease. Their ability to read and assimilate a wide variety of text becomes easier.";
  const solutionText2 =
    aboutData?.solutionText2 ||
    "Now, five years after Ignis’ intervention, 90 percent of the children going to schools in the villages are enrolled in higher education in colleges.";

  const storyHeading = aboutData?.storyHeading || "OUR STORY";
  const storySubtitle = aboutData?.storySubtitle || "What is our Story?";
  const storyParagraph1 =
    aboutData?.storyParagraph1 ||
    "How did two passionate educationists start a social enterprise that reached 604K+ children (404,000+ directly and about 200,000 through partners) and 12,000+ teachers across India?";
  return (
    <main className="min-h-screen bg-[#F8F5EF] flex flex-col justify-between">
      {/* Header Navigation */}
      <Navbar />

      {/* ============================================================== */}
      {/* TOP ANCHOR NAVIGATION: PLAIN INLINE LINKS                      */}
      {/* ============================================================== */}
      <section className="sticky top-[72px] sm:top-[80px] z-30 w-full bg-white/95 backdrop-blur-md border-b border-[#E8E2D7] py-3">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <nav
            aria-label="About Us Navigation"
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-10"
          >
            <a
              href="#vision-mission"
              className="text-[13px] sm:text-[14px] font-semibold text-[#04315D] hover:text-[#A21246] transition-colors underline-offset-4 hover:underline"
            >
              Vision &amp; Mission
            </a>
            <a
              href="#priorities"
              className="text-[13px] sm:text-[14px] font-semibold text-[#04315D] hover:text-[#A21246] transition-colors underline-offset-4 hover:underline"
            >
              Our Priorities
            </a>
            <a
              href="#story"
              className="text-[13px] sm:text-[14px] font-semibold text-[#04315D] hover:text-[#A21246] transition-colors underline-offset-4 hover:underline"
            >
              Our Story
            </a>
          </nav>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 1: VISION & MISSION                                    */}
      {/* ============================================================== */}
      <section
        id="vision-mission"
        className="scroll-mt-24 pt-6 sm:pt-8 lg:pt-10 pb-8 sm:pb-10 lg:pb-12 bg-white border-b border-[#E8E2D7] relative overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          {/* Centered Heading: Matched with Impact Page typography */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] text-[#04315D] font-normal tracking-tight leading-[1.15]">
              VISION &amp; MISSION
            </h2>
          </div>

          {/* Top Row: Image (Left) + Vision & Mission Text (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full relative rounded-2xl sm:rounded-3xl border border-[#E8E2D7] bg-white p-2 sm:p-2.5 shadow-xl shadow-[#04315D]/6 overflow-hidden">
                <div className="relative aspect-[808/623] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#07223F]">
                  <Image
                    src="/images/about/about_hero.jpg"
                    alt="About Ignis"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-5 max-w-[72ch]">
              <div>
                <h3 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#04315D] mb-1.5 leading-snug">
                  {visionHeading}
                </h3>
                <p className="text-base text-[#475569] leading-relaxed font-normal">
                  {visionText}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#04315D] mb-1.5 leading-snug">
                  {missionHeading}
                </h3>
                <div className="space-y-2.5 text-base text-[#475569] leading-relaxed font-normal">
                  <p>{missionPoint1}</p>
                  <p>{missionPoint2}</p>
                  <p>{missionPoint3}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: The Problem & The Solution */}
          <div className="grid gap-6 md:grid-cols-2 md:items-stretch pt-8 border-t border-[#E8E2D7]">
            {/* The Problem */}
            <article className="group flex flex-col overflow-hidden rounded-[28px] sm:rounded-[32px] border border-[#E8E2D7] bg-white shadow-[0_10px_30px_-15px_rgba(11,45,92,.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="px-7 sm:px-8 pt-7 sm:pt-8 pb-5">
                <h3 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#0b2d5c] leading-snug">
                  {problemTitle}
                </h3>
                <div className="mt-3.5 space-y-3 text-[14px] sm:text-[15px] text-[#556987] leading-relaxed font-normal">
                  <p>{problemText1}</p>
                  <p>{problemText2}</p>
                </div>
              </div>

              <div className="mt-auto border-t border-[#E8E2D7] bg-[#FAF8F5] overflow-hidden relative aspect-[16/9] w-full">
                <Image
                  src="/images/about/problem.jpg"
                  alt="Students learning in a rural classroom"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </article>

            {/* The Solution */}
            <article className="group flex flex-col overflow-hidden rounded-[28px] sm:rounded-[32px] border border-[#E8E2D7] bg-white shadow-[0_10px_30px_-15px_rgba(11,45,92,.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="px-7 sm:px-8 pt-7 sm:pt-8 pb-5">
                <h3 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#0b2d5c] leading-snug">
                  {solutionTitle}
                </h3>
                <div className="mt-3.5 space-y-3 text-[14px] sm:text-[15px] text-[#556987] leading-relaxed font-normal">
                  <p>{solutionText1}</p>
                  <p>{solutionText2}</p>
                </div>
              </div>

              <div className="mt-auto border-t border-[#E8E2D7] bg-[#FAF8F5] overflow-hidden relative aspect-[16/9] w-full">
                <Image
                  src="/images/about/solution.jpg"
                  alt="Students collaborating joyfully in an Ignis classroom"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 2: OUR PRIORITIES                                      */}
      {/* ============================================================== */}
      <section
        id="priorities"
        className="scroll-mt-24 pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-14 lg:pb-16 bg-[#FAF8F5] border-b border-[#E8E2D7] relative overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          {/* Centered Heading */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] text-[#04315D] font-normal tracking-tight leading-[1.15]">
              OUR PRIORITIES
            </h2>
          </div>

          {/* Lead Overview Paragraph Card */}
          <div className="max-w-4xl mx-auto mb-10 sm:mb-12">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E8E2D7] bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-[0_10px_30px_-15px_rgba(4,49,93,0.08)]">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#04315D] to-[#A21246]" />
              <p className="text-sm sm:text-[14.5px] lg:text-[15px] text-[#556987] leading-relaxed font-normal">
                Ignis delivers tech-enabled hybrid learning, promoting STEM, English and Life Skills education for underprivileged children through capacity building in low-income schools that cater to them. According to a lean data study by Acumen, 80% of the children Ignis supports come from low-income families earning less than USD 6/day. To date we have reached 604K+ children in total (404,000+ directly and about 200,000 through partners) and trained 12,000+ teachers across more than 1,500 schools.
              </p>
            </div>
          </div>

          {/* 4 Priorities Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 mb-10 sm:mb-12">
            {/* 1. Low-Cost Schools */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E8E2D7] bg-white p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(4,49,93,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-12px_rgba(162,18,70,0.18)] hover:border-[#F7C6D6]">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#A21246] to-[#D92D65]" />
              <div>
                <h3 className="font-serif text-[18px] sm:text-[20px] font-bold text-[#04315D] mb-3 leading-snug pt-1">
                  1. Low-Cost Schools:
                </h3>

                <div className="space-y-3 text-[13px] sm:text-[14px] text-[#556987] leading-relaxed font-normal">
                  <p>
                    We have worked with more than 1,500 schools (604K+ children in total: 404,000+ reached directly and about 200,000 through partners). Our English and Life Skills Lab is a capacity-building programme that costs USD 10 per child per year. Low-cost schools, also called affordable private schools, are those that charge less than INR 20,000 (USD 200–300) per year.
                  </p>
                  <p>
                    We are developing mobile apps to deliver STEM along with English and life skills to help schools equip teachers and support children through synchronous hybrid models, offered at USD 15 per child/year. We aim to scale this to 2.2 million children by 2027, helping classrooms move from rote memorisation to skills-based participatory learning.
                  </p>
                </div>
              </div>
            </article>

            {/* 2. Teacher Fellowship Program for Government Schools */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E8E2D7] bg-white p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(4,49,93,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-12px_rgba(4,49,93,0.18)] hover:border-[#BFD8F2]">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#04315D] to-[#1E6091]" />
              <div>
                <h3 className="font-serif text-[18px] sm:text-[20px] font-bold text-[#04315D] mb-3 leading-snug pt-1">
                  2. Teacher Fellowship Programme for Government Schools:
                </h3>

                <p className="text-[13px] sm:text-[14px] text-[#556987] leading-relaxed font-normal">
                  Supported by grants from partners like H T Parekh Foundation, this community-based intervention (at USD 55 per child/year) continues to scale across government schools toward 920 schools by 2027. Ignis is developing a dedicated division to expand partnerships for this programme.
                </p>
              </div>
            </article>

            {/* 3. Non Profit and Government Partnerships */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E8E2D7] bg-white p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(4,49,93,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-12px_rgba(13,122,102,0.18)] hover:border-[#BCE8DA]">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0D7A66] to-[#35B79A]" />
              <div>
                <h3 className="font-serif text-[18px] sm:text-[20px] font-bold text-[#04315D] mb-3 leading-snug pt-1">
                  3. Non Profit and Government Partnerships:
                </h3>

                <p className="text-[13px] sm:text-[14px] text-[#556987] leading-relaxed font-normal">
                  Ignis worked with the state of Andhra Pradesh to build a similar hybrid model. We have been working with United Way of Hyderabad and Delhi, and Deshpande Foundation to scale similar models.
                </p>
              </div>
            </article>

            {/* 4. Low-Income Learners */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E8E2D7] bg-white p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(4,49,93,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-12px_rgba(4,49,93,0.18)] hover:border-[#BFD8F2]">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#04315D] to-[#1E6091]" />
              <div>
                <h3 className="font-serif text-[18px] sm:text-[20px] font-bold text-[#04315D] mb-3 leading-snug pt-1">
                  4. Low-Income Learners:
                </h3>

                <p className="text-[13px] sm:text-[14px] text-[#556987] leading-relaxed font-normal">
                  We are piloting a B2C model of training low-income learners from schools, colleges and also youth. This affordable solution will be scaled once the apps are developed.
                </p>
              </div>
            </article>
          </div>

          {/* Supporting Priorities Text Blocks & SDGs */}
          <div className="max-w-4xl mx-auto space-y-5">
            {/* Pedagogy & Environment Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Box 1: Activity-based & Conceptual Learning */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E8E2D7] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#04315D]/10 text-[#04315D]">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-[#04315D]/20 to-transparent" />
                </div>
                <p className="text-[13px] sm:text-[14px] text-[#556987] leading-relaxed font-normal">
                  We focus on activity-based learning and encourage group projects, classroom interactions and adopt a participatory approach to learning. We prioritize conceptual understanding rather than rote-based learning. We ensure personal attention for all students. We believe that a culturally relevant purposeful education that prioritizes meta-learning skills and critical thinking will provide students from hitherto deprived communities with the required tools to pursue higher education and make informed choices about their careers. This will ultimately help them break the cycle of intergenerational poverty.
                </p>
              </div>

              {/* Box 2: Environmental Awareness & Nutrition */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E8E2D7] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0D7A66]/10 text-[#0D7A66]">
                    <Leaf className="w-4 h-4" />
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-[#0D7A66]/20 to-transparent" />
                </div>
                <p className="text-[13px] sm:text-[14px] text-[#556987] leading-relaxed font-normal">
                  Awareness of the environment and responsible social behaviour is part of the integrated life skills component of our engagements. For instance, we discourage the use of single-use plastics and target at least a 30% reduction in its use during the first year of engagement. Since we work with predominantly poor communities, we also focus on proper nutrition and hygiene practices.
                </p>
              </div>
            </div>

            {/* UN Sustainable Development Goals Showcase */}
            <div className="rounded-2xl border border-[#E8E2D7] bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#04315D] text-white shadow-sm">
                  <Globe2 className="w-4 h-4" />
                </span>
                <p className="text-sm sm:text-[14.5px] font-semibold text-[#04315D]">
                  We address the following UN mandated Sustainable Development Goals (SDGs):
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {/* SDG 4 */}
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF0F2] border border-[#FCD2D8] text-[#C5192D] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#C5192D]" />
                  <span className="text-xs sm:text-[13px] font-semibold tracking-wide">Quality Education</span>
                </div>

                {/* SDG 5 */}
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF2EE] border border-[#FDD9CF] text-[#FF3A21] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#FF3A21]" />
                  <span className="text-xs sm:text-[13px] font-semibold tracking-wide">Gender Equality</span>
                </div>

                {/* SDG 10 */}
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FDF0F6] border border-[#F9CFE3] text-[#DD1367] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#DD1367]" />
                  <span className="text-xs sm:text-[13px] font-semibold tracking-wide">Reduced Inequality</span>
                </div>

                {/* SDG 1 */}
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF0F2] border border-[#FCD2D8] text-[#E5243B] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#E5243B]" />
                  <span className="text-xs sm:text-[13px] font-semibold tracking-wide">No Poverty</span>
                </div>

                {/* SDG 17 */}
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F0F5FA] border border-[#D0E1F3] text-[#19486A] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#19486A]" />
                  <span className="text-xs sm:text-[13px] font-semibold tracking-wide">Partnerships for the Goals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 3: OUR STORY                                           */}
      {/* ============================================================== */}
      <section
        id="story"
        className="scroll-mt-24 pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-14 lg:pb-18 bg-white border-b border-[#E8E2D7] relative overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          {/* Centered Heading */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] text-[#04315D] font-normal tracking-tight leading-[1.15]">
              {storyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Image Column */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full relative rounded-2xl sm:rounded-3xl border border-[#E8E2D7] bg-white p-2 sm:p-2.5 shadow-xl shadow-[#04315D]/6 overflow-hidden">
                <div className="relative aspect-[1020/593] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#07223F]">
                  <Image
                    src="/images/about/our_story.jpg"
                    alt={storySubtitle}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>

            {/* Right Text Column */}
            <div className="lg:col-span-6 flex flex-col justify-center max-w-[72ch]">
              <h3 className="font-serif text-[20px] sm:text-[24px] lg:text-[26px] font-bold text-[#04315D] mb-2.5 leading-snug">
                {storySubtitle}
              </h3>
              <p className="text-base text-[#475569] leading-relaxed font-normal mb-5">
                {storyParagraph1}
              </p>
              <div>
                <a
                  href="https://www.igniscareers.com/ignis-story/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#A21246] hover:bg-[#860C38] text-white text-[13px] sm:text-[14px] font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
