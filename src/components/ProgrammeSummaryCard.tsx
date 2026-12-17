import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface ProgrammeCardItem {
  id: string;
  title: string;
  summary: string;
  figure?: string;
  figureLabel?: string;
  image: string;
  href: string;
  linkLabel?: string;
  accentColor: string;
}

export default function ProgrammeSummaryCard({ item }: { item: ProgrammeCardItem }) {
  return (
    <Link
      href={item.href}
      className="group relative h-full flex flex-col justify-between rounded-2xl border border-[#E8E2D7] bg-white p-4 sm:p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#A21246]/40 transition-all duration-300 overflow-hidden"
    >
      {/* Top Accent Bar */}
      <div
        className="absolute top-0 left-5 right-5 h-[3px] rounded-b-full transition-all group-hover:left-2 group-hover:right-2"
        style={{ backgroundColor: item.accentColor }}
      />

      <div>
        {/* Uniform 4:3 Watercolor & Ink Illustration */}
        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF8F5] mb-3.5 border border-[#E8E2D7]/60">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 92vw, 360px"
            className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Service / Product Name */}
        <h3 className="font-serif text-[18px] sm:text-[19px] font-bold text-[#04315D] leading-snug mb-1.5 group-hover:text-[#A21246] transition-colors">
          {item.title}
        </h3>

        {/* One Line: What They Get & Who It Is For */}
        <p className="text-[13px] sm:text-[13.5px] text-[#556987] leading-snug mb-3.5">
          {item.summary}
        </p>

        {item.figure && (
          <div className="flex items-baseline gap-2 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E8E2D7] mb-3.5">
            <span
              className="font-serif text-[16px] font-bold tracking-tight leading-none whitespace-nowrap shrink-0"
              style={{ color: item.accentColor }}
            >
              {item.figure}
            </span>
            {item.figureLabel && (
              <span className="text-xs font-medium text-[#475569] leading-tight">
                {item.figureLabel}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Link */}
      <div className="pt-3 border-t border-[#F1EBE1] flex items-center justify-between text-[13px] font-semibold" style={{ color: item.accentColor }}>
        <span>{item.linkLabel || "Explore details"}</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
