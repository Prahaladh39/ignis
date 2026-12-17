import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IgnisInMediaMarquee from "@/components/IgnisInMediaMarquee";
import TeacherTrainingSection from "@/components/TeacherTrainingSection";
import ProgrammeSummaryCard, { ProgrammeCardItem } from "@/components/ProgrammeSummaryCard";
import { getForSchoolsPageData } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "For Schools | English and Life Skills Lab (ELSL) | Ignis Careers",
  description:
    "Partner with Ignis to build a stronger learning culture in your school: English and Life Skills Lab (ELSL), STEM Labs, and Ignis Career Awareness Program.",
};

export default async function ForSchoolsPage() {
  const schoolData = await getForSchoolsPageData();

  const elslHeading = schoolData?.elslHeading || "English and Life Skills Lab (ELSL)";
  const elslParagraph1 =
    schoolData?.elslParagraph1 ||
    "This is Ignis Careers' flagship product. It is a comprehensive school partnership aimed at imparting English and Life Skills to students and creating a culture of joyful learning in schools.";
  const elslParagraph2 =
    schoolData?.elslParagraph2 ||
    "The integrated Life Skills component covers Problem Solving, Decision Making, Creative Thinking, Critical Thinking, Self Awareness, Empathy, Interpersonal Relationship, Good Communication, and Emotional Balance, as recommended by WHO and UNICEF.";

  const stemHeading = schoolData?.stemHeading || "STEM Labs";
  const stemDescription =
    schoolData?.stemDescription ||
    "Ignis Careers has set up 25 STEM Labs in rural schools to give them access to experiential science and maths learning.";

  const careerHeading = schoolData?.careerHeading || "Ignis Career Awareness Programme";
  const careerDescription =
    schoolData?.careerDescription ||
    "Career choices are often limited by the lack of exposure to opportunities. The Ignis Career Awareness Programme addresses this by providing children with an understanding of career pathways.";

  const schoolProgrammes: ProgrammeCardItem[] = [
    {
      id: "elsl",
      title: "English & Life Skills Lab (Grades 1–10)",
      summary: "Communication, confidence and life skills.",
      image: "/images/illustrations/programmes/school-elsl-v2.jpg",
      href: "#elsl",
      linkLabel: "Explore ELSL",
      accentColor: "#A21246",
    },
    {
      id: "stem-labs",
      title: "STEM Labs",
      summary: "Hands-on science, inquiry and problem-solving.",
      image: "/images/illustrations/programmes/school-stem-v2.jpg",
      href: "#stem-labs",
      linkLabel: "Explore STEM",
      accentColor: "#04315D",
    },
    {
      id: "career-awareness",
      title: "Career Awareness Programme (Grades 8–12)",
      summary: "Career exploration and future readiness.",
      image: "/images/illustrations/programmes/school-careers-v3.jpg",
      href: "#career-awareness",
      linkLabel: "Explore Career Programme",
      accentColor: "#A21246",
    },
    {
      id: "teacher-development",
      title: "Teacher Development",
      summary: "Participatory teaching and teacher capacity building.",
      image: "/images/illustrations/programmes/csr-teachers-v3.jpg",
      href: "#teacher-development",
      linkLabel: "Explore Teacher Training",
      accentColor: "#04315D",
    },
  ];
  return (
    <main className="min-h-screen bg-[#F8F5EF] flex flex-col justify-between">
      {/* Header Navigation */}
      <Navbar />

      {/* ============================================================== */}
      {/* TOP SERVICE CARDS: REPLACING MAROON BUTTONS WITH UNIFORM CARDS */}
      {/* ============================================================== */}
      <section className="py-8 sm:py-10 bg-[#FAF8F5] border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-7">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#A21246] block mb-1.5">
              School Partnerships
            </span>
            <h1 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] text-[#04315D] font-normal tracking-tight leading-tight">
              Services &amp; Programmes for Schools
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {schoolProgrammes.map((item) => (
              <ProgrammeSummaryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION: ENGLISH AND LIFE SKILLS LAB (ELSL)                    */}
      {/* ============================================================== */}
      <section id="elsl" className="scroll-mt-24 bg-white border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-8 sm:pb-12">
          {/* Centered Heading: Matched with Impact Page typography */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] text-[#04315D] font-normal tracking-tight leading-[1.15]">
              {elslHeading}
            </h2>

            {/* Editorial Diamond Divider */}
            <div className="flex items-center justify-center gap-4 my-3.5">
              <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#A21246]/40" />
              <div className="w-2 h-2 rotate-45 bg-[#A21246]" />
              <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#A21246]/40" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="space-y-3 text-base text-[#475569] leading-relaxed font-normal max-w-[72ch]">
                <p>{elslParagraph1}</p>
                <p>{elslParagraph2}</p>
              </div>
            </div>

            {/* Right Image Column: Clean with No Background */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full relative max-w-[500px]">
                <Image
                  src="/images/prt.png"
                  alt="English and Life Skills Lab (ELSL) Key Features"
                  width={576}
                  height={336}
                  className="w-full h-auto object-contain drop-shadow-sm"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Centered Continuation Text & Videos */}
          <div className="mt-4 sm:mt-6 lg:mt-8">
            {/* Centered Descriptive Text */}
            <div className="text-center max-w-[72ch] mx-auto space-y-2 mb-6 sm:mb-8">
              <p className="text-base text-[#475569] leading-relaxed font-normal">
                The year-long support programme includes 42 hours of teacher training and curriculum orientation. The training focuses on helping teachers adopt a participatory, learner-centred approach to education that focuses on understanding and internalising concepts than memory.
              </p>
              <p className="text-base text-[#475569] leading-relaxed font-normal">
                ELSL comprises 8 levels of an age-appropriate and culturally relevant curriculum for Classes 2 to 10. The carefully created lessons and activities build everyday English fluency, critical thinking and confidence.
              </p>
            </div>

            {/* 2 YouTube Videos in Responsive 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#E8E2D7] shadow-md hover:shadow-xl transition-all duration-300 bg-[#07223F] hover:-translate-y-1">
                <iframe
                  src="https://www.youtube.com/embed/7nyQzSlvT18?rel=0&modestbranding=1"
                  title="ELSL Classroom Experience - Ignis Careers"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#E8E2D7] shadow-md hover:shadow-xl transition-all duration-300 bg-[#07223F] hover:-translate-y-1">
                <iframe
                  src="https://www.youtube.com/embed/lqIuYYqgZW4?rel=0&modestbranding=1"
                  title="English and Life Skills Lab in Action - Ignis Careers"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION: STEM LABS                                             */}
      {/* ============================================================== */}
      <section id="stem-labs" className="scroll-mt-24 bg-[#FAF8F5] border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-8 sm:pb-12">
          {/* Centered Heading: Matched with Impact Page typography */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] text-[#04315D] font-normal tracking-tight leading-[1.15]">
              {stemHeading}
            </h2>

            {/* Editorial Diamond Divider */}
            <div className="flex items-center justify-center gap-4 my-3.5">
              <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#A21246]/40" />
              <div className="w-2 h-2 rotate-45 bg-[#A21246]" />
              <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#A21246]/40" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="space-y-3 text-base text-[#475569] leading-relaxed font-normal max-w-[72ch]">
                <p>
                  Ignis combines classroom learning with purposeful digital engagement. Ignis has developed a STEM curriculum for children from Classes 6 to 10 that prioritises cognitive development over memorisation.
                </p>

                <p>
                  The activity-based curriculum encourages children to internalise basic concepts and derive understanding through experiment and observation. The programme encourages critical enquiry and discovery through participatory projects and complementary audio-visual aids.
                </p>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full relative rounded-2xl sm:rounded-3xl border border-[#E8E2D7] bg-white p-2 sm:p-2.5 shadow-sm overflow-hidden">
                <Image
                  src="/images/illustrations/programmes/school-stem-v2.jpg"
                  alt="Watercolor illustration of Ignis STEM Labs classroom engagement"
                  width={840}
                  height={630}
                  className="w-full h-auto rounded-xl sm:rounded-2xl transition-transform duration-500 hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION: IGNIS CAREER AWARENESS PROGRAM                        */}
      {/* ============================================================== */}
      <section id="career-awareness" className="scroll-mt-24 bg-white border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-10 sm:pb-14">
          {/* Centered Heading: Matched with Impact Page typography */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] text-[#04315D] font-normal tracking-tight leading-[1.15]">
              {careerHeading}
            </h2>

            {/* Editorial Diamond Divider */}
            <div className="flex items-center justify-center gap-4 my-3.5">
              <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#A21246]/40" />
              <div className="w-2 h-2 rotate-45 bg-[#A21246]" />
              <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#A21246]/40" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Image Column */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full relative rounded-2xl sm:rounded-3xl border border-[#E8E2D7] bg-white p-2 sm:p-2.5 shadow-sm overflow-hidden">
                <Image
                  src="/images/illustrations/programmes/school-careers-v3.jpg"
                  alt="Watercolor illustration of students presenting career awareness projects"
                  width={840}
                  height={630}
                  className="w-full h-auto rounded-xl sm:rounded-2xl transition-transform duration-500 hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="space-y-3 text-base text-[#475569] leading-relaxed font-normal max-w-[72ch]">
                <p>
                  The career awareness programme is part of our commitment towards a holistic approach to education. Children from vulnerable communities, mostly first-generation learners, are often at a loss about the career choices available and the steps required to achieve their career goals.
                </p>

                <p>
                  Ignis offers a range of customised programmes ranging from a one-day introductory engagement to a comprehensive month-long programme that focuses on guiding children through a path of self-discovery of their interests, talents, and intellectual and emotional quotients to narrow down their career options. The programme also guides them on seeking and availing scholarships and other government aids, and includes a parent counselling session.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION: TEACHER DEVELOPMENT                                   */}
      {/* ============================================================== */}
      <div id="teacher-development" className="scroll-mt-24 bg-[#FAF8F5]">
        <TeacherTrainingSection />
      </div>

      {/* ============================================================== */}
      {/* SECTION: IGNIS IN MEDIA (Moved to end of page)                 */}
      {/* ============================================================== */}
      <IgnisInMediaMarquee />

      {/* Footer */}
      <Footer />
    </main>
  );
}
