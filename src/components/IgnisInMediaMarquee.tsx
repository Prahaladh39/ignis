"use client";

import Image from "next/image";

export interface MediaOutlet {
  name: string;
  logo?: string;
}

const DEFAULT_MEDIA: MediaOutlet[] = [
  { name: "Business Standard", logo: "/images/media/lg-1.jpg" },
  { name: "BW Education", logo: "/images/media/lg-2.jpg" },
  { name: "The Economic Times", logo: "/images/media/lg-3.jpg" },
  { name: "EdTechReview", logo: "/images/media/lg-4.jpg" },
  { name: "Inc42", logo: "/images/media/lg-5.jpg" },
  { name: "The Hindu BusinessLine", logo: "/images/media/lg-7.jpg" },
  { name: "Onmanorama", logo: "/images/media/lg-8.jpg" },
  { name: "Telangana Today", logo: "/images/media/lg-9.jpg" },
  { name: "YourStory", logo: "/images/media/lg-10.jpg" },
  { name: "ET NOW", logo: "/images/partners/lg-11.jpg" },
  { name: "ETV Telangana", logo: "/images/media/lg-12.jpg" },
  { name: "CNBC TV18", logo: "/images/media/lg-13.jpg" },
];

export default function IgnisInMediaMarquee({
  mediaList = DEFAULT_MEDIA,
  className = "",
}: {
  mediaList?: MediaOutlet[];
  className?: string;
}) {
  return (
    <section className={`relative py-10 sm:py-14 bg-white border-b border-[#E8E2D7] ${className}`}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#04315D] font-normal tracking-tight mb-3">
            Ignis in Media
          </h2>

          <p className="text-[#556987] text-sm sm:text-[15px] leading-relaxed font-normal">
            Covered by leading national and regional publications for transforming grassroots education and teacher capability.
          </p>
        </div>

        {/* Static Logo Row / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center py-2">
          {mediaList.map((outlet) => (
            <div key={outlet.name} className="flex items-center justify-center p-2">
              {outlet.logo ? (
                <Image
                  src={outlet.logo}
                  alt={outlet.name}
                  width={180}
                  height={64}
                  className="max-h-[48px] sm:max-h-[56px] max-w-[150px] sm:max-w-[180px] w-auto h-auto object-contain opacity-90 hover:opacity-100 transition-opacity mix-blend-multiply"
                />
              ) : (
                <span className="text-sm font-semibold text-[#04315D]">{outlet.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
