"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "For Schools", href: "/for-schools" },
  { label: "Impact", href: "/impact" },
  { label: "CSR Support", href: "/csr-support" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E8E2D7] transition-all">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group py-2">
          <Image
            src="/images/ignis_logo_clean.png"
            alt="Ignis"
            width={120}
            height={56}
            priority
            className="h-12 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
          />
        </Link>

        {/* Desktop Plain Page Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#2D3748]">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="hover:text-[#A21246] transition-colors py-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Center Floating Partner Button for Mobile & Tablets */}
        <div className="flex lg:hidden items-center justify-center">
          <Link
            href="#work-with-us"
            className="animate-cta-float inline-flex items-center gap-1.5 bg-[#A21246] hover:bg-[#860E3A] text-white text-[11.5px] xs:text-xs sm:text-[13px] font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg shadow-md shadow-[#A21246]/25 hover:shadow-lg transition-all duration-200 border border-white/20 active:translate-y-0"
          >
            <span>Partner with Us</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Right CTA Button & Social Icons (Desktop only) */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="#work-with-us"
            className="inline-flex items-center gap-2 bg-[#A21246] hover:bg-[#860E3A] text-white text-[14px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 group"
          >
            <span>Partner with Ignis</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          {/* Social Media Links with Official Brand Colors (Right of Button) */}
          <div className="flex items-center gap-1.5 border-l border-[#E8E2D7] pl-3.5">
            <a
              href="https://www.facebook.com/IgnisCareers"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:scale-110 hover:bg-[#1877F2]/10 transition-all duration-200"
              aria-label="Facebook"
            >
              <svg className="w-[18px] h-[18px] text-[#1877F2] fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/ignis_careers?utm_source=ig_web_button_share_sheet&srtk=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:scale-110 hover:bg-[#E4405F]/10 transition-all duration-200"
              aria-label="Instagram"
            >
              <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24">
                <defs>
                  <radialGradient id="nav-ig-radial" cx="30%" cy="107%" r="150%">
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="10%" stopColor="#fdf497" />
                    <stop offset="50%" stopColor="#fd5949" />
                    <stop offset="68%" stopColor="#d6249f" />
                    <stop offset="100%" stopColor="#285AEB" />
                  </radialGradient>
                </defs>
                <rect width="24" height="24" rx="6.5" fill="url(#nav-ig-radial)" />
                <rect x="4.5" y="4.5" width="15" height="15" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="3.7" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                <circle cx="16.5" cy="7.5" r="1.1" fill="#FFFFFF" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/ignis-careers/home/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:scale-110 hover:bg-[#0A66C2]/10 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <svg className="w-[18px] h-[18px] text-[#0A66C2] fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/channel/UC2Jp1jcGqAK-alzwvJbOLhQ"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:scale-110 hover:bg-[#FF0000]/10 transition-all duration-200"
              aria-label="YouTube"
            >
              <svg className="w-[19px] h-[19px] text-[#FF0000] fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#04315D] hover:bg-[#EAE4D7] rounded-lg transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F5EF] border-b border-[#E2DDD5] px-6 py-6 animate-fade-in shadow-xl max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col gap-3 text-base font-medium text-[#04315D]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#E8E2D7]/60 py-2.5 hover:text-[#A21246] transition-colors font-medium text-[16px]"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3">
              <Link
                href="#work-with-us"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex justify-center items-center gap-2 bg-[#A21246] hover:bg-[#860E3A] text-white text-[15px] font-medium px-6 py-3 rounded-full shadow transition-colors"
              >
                <span>Partner with Ignis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Mobile Social Links with Official Brand Colors */}
              <div className="flex items-center justify-center gap-3 mt-4 pt-3 border-t border-[#E8E2D7]">
                <a
                  href="https://www.facebook.com/IgnisCareers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-[#E8E2D7] shadow-xs hover:scale-105 transition-transform"
                  aria-label="Facebook"
                >
                  <svg className="w-[18px] h-[18px] text-[#1877F2] fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/ignis_careers?utm_source=ig_web_button_share_sheet&srtk=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-[#E8E2D7] shadow-xs hover:scale-105 transition-transform"
                  aria-label="Instagram"
                >
                  <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24">
                    <defs>
                      <radialGradient id="mob-nav-ig-radial" cx="30%" cy="107%" r="150%">
                        <stop offset="0%" stopColor="#fdf497" />
                        <stop offset="10%" stopColor="#fdf497" />
                        <stop offset="50%" stopColor="#fd5949" />
                        <stop offset="68%" stopColor="#d6249f" />
                        <stop offset="100%" stopColor="#285AEB" />
                      </radialGradient>
                    </defs>
                    <rect width="24" height="24" rx="6.5" fill="url(#mob-nav-ig-radial)" />
                    <rect x="4.5" y="4.5" width="15" height="15" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="3.7" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle cx="16.5" cy="7.5" r="1.1" fill="#FFFFFF" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/ignis-careers/home/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-[#E8E2D7] shadow-xs hover:scale-105 transition-transform"
                  aria-label="LinkedIn"
                >
                  <svg className="w-[18px] h-[18px] text-[#0A66C2] fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/channel/UC2Jp1jcGqAK-alzwvJbOLhQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-[#E8E2D7] shadow-xs hover:scale-105 transition-transform"
                  aria-label="YouTube"
                >
                  <svg className="w-[19px] h-[19px] text-[#FF0000] fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
