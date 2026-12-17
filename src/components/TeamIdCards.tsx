import Image from "next/image";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  accentGradient: string;
  image: string;
  linkedin?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "rennis-joseph",
    name: "Rennis Joseph",
    role: "CEO and Founder",
    accentGradient: "from-[#A21246] to-[#D92D65]",
    image: "/images/team/rennis_joseph.jpg",
    linkedin: "https://www.linkedin.com/in/rennis-joseph/",
  },
  {
    id: "immaculate-mary",
    name: "Immaculate Mary",
    role: "Co-founder",
    accentGradient: "from-[#A21246] to-[#D92D65]",
    image: "/images/team/imma_mary.jpg",
    linkedin: "https://www.linkedin.com/in/immaculate-mary-rennis-a3134311b/",
  },
  {
    id: "srinivas-medavarapu",
    name: "Srinivas Medavarapu",
    role: "Senior Manager – Finance & Accounts",
    accentGradient: "from-[#04315D] to-[#1E6091]",
    image: "/images/team/srinivas.jpg",
  },
  {
    id: "s-susheel-kumar",
    name: "S. Susheel Kumar",
    role: "Manager – Research",
    accentGradient: "from-[#04315D] to-[#1E6091]",
    image: "/images/team/susheel.jpg",
    linkedin: "https://in.linkedin.com/in/susheel-kumar-bb77645b",
  },
  {
    id: "v-raghava",
    name: "V. Raghava",
    role: "Manager – HR & Operations",
    accentGradient: "from-[#04315D] to-[#1E6091]",
    image: "/images/team/raghava.jpg",
    linkedin: "https://www.linkedin.com/in/raghav-v-04a927223/",
  },
  {
    id: "k-younus",
    name: "K Younus",
    role: "Manager – Admin",
    accentGradient: "from-[#04315D] to-[#1E6091]",
    image: "/images/team/younas.jpg",
  },
  {
    id: "varanganti-suman",
    name: "Varanganti Suman",
    role: "Branch Manager",
    accentGradient: "from-[#04315D] to-[#1E6091]",
    image: "/images/team/varanganti.jpg",
  },
  {
    id: "dijina-bastin-k-g",
    name: "Dijina Bastin K G",
    role: "Program Manager",
    accentGradient: "from-[#04315D] to-[#1E6091]",
    image: "/images/team/dijina.jpg",
    linkedin: "https://www.linkedin.com/in/dijina-bastin-k-g-05a1661b2/",
  },
  {
    id: "sonia-mary-pippin",
    name: "Sonia Mary Pippin",
    role: "HR – Business Partner",
    accentGradient: "from-[#04315D] to-[#1E6091]",
    image: "/images/team/sonia.jpg",
    linkedin: "https://in.linkedin.com/in/sonia-mary-pippin-a1196746",
  },
  {
    id: "kotha-sravani",
    name: "Kotha Sravani",
    role: "Assistant Manager Academics",
    accentGradient: "from-[#0D7A66] to-[#35B79A]",
    image: "/images/team/kotha.jpg",
    linkedin: "https://www.linkedin.com/in/sravani-kotha-16b647203/",
  },
  {
    id: "madhurima-malladeb",
    name: "Madhurima Malladeb",
    role: "Senior Associate, Research and Training",
    accentGradient: "from-[#0D7A66] to-[#35B79A]",
    image: "/images/team/madhurima.jpg",
    linkedin: "https://www.linkedin.com/in/madhurima-malladeb-53807b49/",
  },
  {
    id: "t-hari-prasad",
    name: "T. Hari Prasad",
    role: "Sr. Business Executive",
    accentGradient: "from-[#D4520C] to-[#F28C2B]",
    image: "/images/team/hari_prasad.jpg",
  },
  {
    id: "arundhathy-g-j",
    name: "Arundhathy G J",
    role: "English & Life Skills – Trainer",
    accentGradient: "from-[#0D7A66] to-[#35B79A]",
    image: "/images/team/arundhathy.jpg",
    linkedin: "https://www.linkedin.com/in/arundhathy-g-j-978526301/",
  },
  {
    id: "rushdhamol-r-s",
    name: "Rushdhamol R S",
    role: "English & Life Skills – Trainer",
    accentGradient: "from-[#0D7A66] to-[#35B79A]",
    image: "/images/team/rushdhamol.jpg",
    linkedin: "https://www.linkedin.com/in/rushdha-rafeek-5ba19a299",
  },
  {
    id: "m-gauthami",
    name: "M Gauthami",
    role: "Finance & Admin Assistant",
    accentGradient: "from-[#D4520C] to-[#F28C2B]",
    image: "/images/team/gauthami.jpg",
  },
  {
    id: "anitha",
    name: "Anitha",
    role: "Office – Assistant",
    accentGradient: "from-[#D4520C] to-[#F28C2B]",
    image: "/images/team/anitha.jpg",
  },
];

export default function TeamIdCards({ members }: { members?: TeamMember[] } = {}) {
  const displayMembers = members && members.length > 0 ? members : TEAM_MEMBERS;

  return (
    <div className="w-full">
      {/* Grid of Clean ID Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
        {displayMembers.map((member) => (
          <div
            key={member.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E8E2D7] bg-white p-5 sm:p-6 shadow-[0_8px_24px_-6px_rgba(4,49,93,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_44px_-12px_rgba(4,49,93,0.18)] hover:border-[#D0C7B8]"
          >
            {/* Top Lanyard Clip Attachment Slot */}
            <div className="w-14 h-2 rounded-full bg-[#EFEAE1] border border-[#DCD4C6] shadow-inner mx-auto mb-4" />

            {/* Top Card Gradient Bar */}
            <div
              className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${member.accentGradient}`}
            />

            {/* ID Card Portrait Photo */}
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#07223F] border border-[#E8E2D7] shadow-sm mb-4 group-hover:shadow-md transition-shadow">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
              />
            </div>

            {/* Name & Role & Optional LinkedIn */}
            <div className="text-center px-1 pb-1 flex flex-col items-center">
              <h3 className="font-serif text-[18px] sm:text-[19px] font-bold text-[#04315D] leading-tight mb-1 group-hover:text-[#A21246] transition-colors">
                {member.name}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] font-semibold text-[#A21246] leading-snug">
                {member.role}
              </p>

              {member.linkedin ? (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name}'s LinkedIn profile`}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A66C2]/10 hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white transition-all text-xs font-semibold mt-3 group/btn"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 0 0 1.61-1.6 1.6 1.6 0 0 0-1.61-1.6A1.6 1.6 0 0 0 4.85 7.16a1.6 1.6 0 0 0 1.61 1.6m1.39 9.74v-8.37H5.07v8.37z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              ) : (
                <div className="h-7 mt-3" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
