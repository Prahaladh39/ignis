import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamIdCards, { TeamMember } from "@/components/TeamIdCards";
import { client } from "@/sanity/lib/client";
import { getTeamPageHeaderData } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Our Team | Ignis Careers",
  description: "The Ignis Team: One team – One mission.",
};

// Revalidate team page every 60 seconds (Next.js ISR)
export const revalidate = 60;

const GRADIENTS = [
  "from-[#A21246] to-[#D92D65]",
  "from-[#04315D] to-[#1E6091]",
  "from-[#0D7A66] to-[#35B79A]",
  "from-[#D4520C] to-[#F28C2B]",
];

async function getSanityTeamMembers(): Promise<TeamMember[]> {
  try {
    const query = `*[_type == "teamMember"] | order(order asc) {
      _id,
      name,
      role,
      "image": image.asset->url,
      linkedin,
      order
    }`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await client.fetch<any[]>(query);
    if (!Array.isArray(data) || data.length === 0) return [];

    return data.map((item, idx) => ({
      id: item._id,
      name: item.name,
      role: item.role,
      accentGradient: GRADIENTS[idx % GRADIENTS.length],
      image: item.image || "/images/team/rennis_joseph.jpg",
      linkedin: item.linkedin,
    }));
  } catch (err) {
    console.error("Sanity query notice (using fallback team data):", err);
    return [];
  }
}

export default async function TeamPage() {
  const [sanityMembers, headerData] = await Promise.all([
    getSanityTeamMembers(),
    getTeamPageHeaderData(),
  ]);

  const pageTitle = headerData?.heading || "The Ignis Team";
  const pageSubtitle = headerData?.subheading || "One team – One mission.";

  return (
    <main className="min-h-screen bg-[#F8F5EF] flex flex-col justify-between">
      {/* Header Navigation */}
      <Navbar />

      {/* Compact Header */}
      <section className="pt-6 sm:pt-8 pb-5 sm:pb-6 bg-white border-b border-[#E8E2D7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <h1 className="font-serif text-[26px] sm:text-[32px] lg:text-[36px] text-[#04315D] font-normal tracking-tight leading-tight">
            {pageTitle}
          </h1>

          {/* Editorial Diamond Divider */}
          <div className="flex items-center justify-center gap-3 my-2">
            <div className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#A21246]/40" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#A21246]" />
            <div className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#A21246]/40" />
          </div>

          <p className="font-serif text-[15px] sm:text-[17px] font-semibold text-[#A21246] italic">
            {pageSubtitle}
          </p>
        </div>
      </section>

      {/* Standalone Team ID Cards Showcase */}
      <section className="py-6 sm:py-8 lg:py-10 bg-[#F8F5EF] relative">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          <TeamIdCards members={sanityMembers.length > 0 ? sanityMembers : undefined} />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
