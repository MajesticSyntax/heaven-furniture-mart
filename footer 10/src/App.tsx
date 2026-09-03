import React from 'react';

// Social Icon Components
function FacebookIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-[#1877F2] shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
      <defs>
        <radialGradient id="ig-grad" cx="20%" cy="100%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="10%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5" fill="none" stroke="url(#ig-grad)" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="url(#ig-grad)" strokeWidth="2.2" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="url(#ig-grad)" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
      <rect x="2" y="4" width="20" height="16" rx="4" fill="#FF0000" />
      <polygon points="10,8.5 15.5,12 10,15.5" fill="#FFFFFF" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#25D366">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

// Decorative Watermark Text SVG Component for HEAVEN FURNITURE
function HeavenFurnitureWatermark() {
  return (
    <div className="w-full select-none pointer-events-none mt-8 sm:mt-12 md:mt-16 lg:mt-20 overflow-hidden">
      <svg
        viewBox="0 0 1650 220"
        className="w-full h-auto max-h-[260px] translate-y-2"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text
          x="0"
          y="195"
          fill="#C4C8CE"
          fontFamily="'Antonio', 'Big Shoulders Display', 'Arial Narrow', sans-serif"
          fontWeight="700"
          fontSize="230"
          letterSpacing="1"
          style={{ textTransform: 'uppercase' }}
        >
          HEAVEN
        </text>
        <text
          x="1650"
          y="195"
          textAnchor="end"
          fill="#C4C8CE"
          fontFamily="'Antonio', 'Big Shoulders Display', 'Arial Narrow', sans-serif"
          fontWeight="700"
          fontSize="230"
          letterSpacing="1"
          style={{ textTransform: 'uppercase' }}
        >
          FURNITURE
        </text>
      </svg>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#ECEEF0] flex flex-col justify-between p-3 sm:p-5 md:p-7 lg:p-8 selection:bg-neutral-200">
      {/* Top Main White Container Card */}
      <div className="w-full bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[36px] pt-8 sm:pt-10 md:pt-12 lg:pt-14 px-6 sm:px-10 md:px-12 lg:px-16 pb-0 flex flex-col justify-between shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
        
        {/* Upper 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-4 lg:gap-6 xl:gap-8 items-start">
          
          {/* Column 1: Studio Headline */}
          <div className="sm:col-span-2 md:col-span-4 pr-0 md:pr-2">
            <h1 className="text-[24px] sm:text-[27px] md:text-[28px] lg:text-[32px] font-extrabold text-[#111317] tracking-tight leading-[1.18]">
              LUXURY FURNITURE &amp;<br />
              INTERIOR STYLING<br />
              STUDIO.
            </h1>
          </div>

          {/* Column 2: Discover Links */}
          <div className="sm:col-span-1 md:col-span-2">
            <h2 className="text-[16px] font-semibold text-[#111317] mb-3.5">
              Discover
            </h2>
            <nav className="flex flex-col space-y-2">
              <a
                href="#journey"
                className="text-[14.5px] text-[#4B5058] hover:text-[#111317] transition-colors w-fit font-normal"
              >
                Journey
              </a>
              <a
                href="#journal"
                className="text-[14.5px] text-[#4B5058] hover:text-[#111317] transition-colors w-fit font-normal"
              >
                Journal
              </a>
              <a
                href="#connect"
                className="text-[14.5px] text-[#4B5058] hover:text-[#111317] transition-colors w-fit font-normal"
              >
                Connect
              </a>
              <a
                href="https://maps.app.goo.gl/VVxFcU8eRg7FDq6b8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14.5px] text-[#4B5058] hover:text-[#111317] transition-colors w-fit font-normal"
              >
                Showroom
              </a>
            </nav>
          </div>

          {/* Column 3: Connect Social Badges */}
          <div className="sm:col-span-1 md:col-span-3">
            <h2 className="text-[16px] font-semibold text-[#111317] mb-3.5">
              Connect
            </h2>
            <div className="flex flex-col space-y-2">
              {/* Facebook Pill */}
              <a
                href="https://facebook.com/heavenfurnituremart"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white text-[13px] text-[#2C2E33] hover:border-neutral-400 hover:bg-neutral-50/70 transition-all w-fit shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <FacebookIcon />
                <span>@heavenfurnituremart</span>
              </a>

              {/* Instagram Pill */}
              <a
                href="https://instagram.com/heavenfurnituremart"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white text-[13px] text-[#2C2E33] hover:border-neutral-400 hover:bg-neutral-50/70 transition-all w-fit shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <InstagramIcon />
                <span>@heavenfurnituremart</span>
              </a>

              {/* YouTube Pill */}
              <a
                href="https://youtube.com/@heavenfurnituremart"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white text-[13px] text-[#2C2E33] hover:border-neutral-400 hover:bg-neutral-50/70 transition-all w-fit shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <YouTubeIcon />
                <span>@heavenfurnituremart</span>
              </a>

              {/* WhatsApp Pill */}
              <a
                href="https://wa.me/8801960481983"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white text-[13px] text-[#2C2E33] hover:border-neutral-400 hover:bg-neutral-50/70 transition-all w-fit shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <WhatsAppIcon />
                <span>@heavenfurnituremart</span>
              </a>
            </div>
          </div>

          {/* Column 4: Contact & Studio Info */}
          <div className="sm:col-span-2 md:col-span-3 flex flex-col">
            {/* Request a Quote CTA */}
            <div className="mb-3.5">
              <a
                href="https://wa.me/8801960481983?text=Hello,%20I%20would%20like%20to%20request%20a%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 group w-fit"
              >
                <span className="text-[17.5px] font-bold text-[#D8232A] group-hover:underline">
                  Request a Quote
                </span>
                <span className="w-5 h-5 rounded-full bg-[#D8232A] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <svg className="w-3 h-3 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <p className="text-[13px] text-[#D86B6B] mt-0.5 font-normal">
                Let's create something custom.
              </p>
            </div>

            {/* Phone & WhatsApp Links */}
            <div className="space-y-0.5 mb-2.5 text-[14px]">
              <a
                href="tel:+8001960481983"
                className="block text-[#111317] font-medium hover:text-[#D8232A] transition-colors"
              >
                +800 1960-481983
              </a>
              <a
                href="https://wa.me/8801960481983"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[#4B5058] hover:text-[#111317] transition-colors"
              >
                wa.me/8801960481983
              </a>
            </div>

            {/* Subtle Divider */}
            <div className="w-full max-w-[280px] border-t border-[#E5E7EB] my-2.5" />

            {/* Email Address */}
            <a
              href="mailto:heavenfurnituremart@gmail.com"
              className="text-[14px] text-[#111317] hover:text-[#D8232A] transition-colors mb-5 block w-fit"
            >
              heavenfurnituremart@gmail.com
            </a>

            {/* Showroom Experience */}
            <div>
              <a
                href="https://maps.app.goo.gl/VVxFcU8eRg7FDq6b8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 group w-fit"
              >
                <span className="text-[15.5px] font-bold text-[#111317] group-hover:text-black">
                  Showroom Experience
                </span>
                <span className="w-4 h-4 rounded-full bg-[#111317] text-white flex items-center justify-center transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <svg className="w-2.5 h-2.5 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <p className="text-[13px] text-[#7A7F87] mt-0.5 font-normal">
                Visit our physical studio.
              </p>
            </div>
          </div>

        </div>

        {/* Large Architectural "HEAVEN FURNITURE" Watermark */}
        <HeavenFurnitureWatermark />
      </div>

      {/* Bottom Exterior Copyright & Location Bar */}
      <footer className="pt-4 pb-2 px-2 sm:px-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[13px] text-[#1F2226] font-normal">
        <div className="flex items-center gap-6 sm:gap-8">
          <span>Heaven Furniture Mart © 2026</span>
          <a
            href="#privacy"
            className="hover:underline hover:text-black transition-colors"
          >
            Data Privacy
          </a>
        </div>
        <div>
          <span>Showroom: Chattogram</span>
        </div>
      </footer>
    </div>
  );
}
