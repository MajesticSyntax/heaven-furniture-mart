/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, MessageSquare, Phone, ExternalLink, Check, Copy } from 'lucide-react';
import storeImg from './assets/images/492003132_1268970315234465_7708280037184223401_n.jpg';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const phoneNumber = '01960481983';
  const fullPhone = '+880 1960-481983';
  const whatsappUrl = 'https://wa.me/8801960481983?text=Hello%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20custom%20furniture.';
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Heaven+Furniture+Mart+Agrabad+Access+Rd+Chattogram';

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText('01960481983');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen w-full bg-[#E5E9EE] flex items-center justify-center p-4 sm:p-6 md:p-12 overflow-hidden relative selection:bg-[#B88B58]/20 selection:text-[#29221C]">
      {/* Subtle ambient lighting effects to replicate the soft studio lighting in reference */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-white/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#D8E0E8]/50 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-20 xl:gap-28 relative z-10 py-8">
        
        {/* Left Column: CTA & Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-md w-full"
        >
          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-faculty text-[#29221C] text-[43px] font-normal leading-[49.84px] tracking-normal"
          >
            Ready to build something<br />custom?
          </motion.h1>

          {/* WhatsApp CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10"
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.025, backgroundColor: '#A97E4D' }}
              whileTap={{ scale: 0.975 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="group inline-flex items-center justify-center px-7 py-3.5 bg-[#B88B58] text-white rounded-md font-sans text-[15px] font-medium tracking-wide shadow-md shadow-[#B88B58]/20 hover:shadow-lg hover:shadow-[#B88B58]/30 transition-shadow duration-200"
            >
              {/* Custom Quote/Chat Bubble Icon matching screenshot */}
              <svg 
                className="w-4 h-4 mr-2.5 fill-current text-white/95 shrink-0" 
                viewBox="0 0 24 24"
              >
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
                <path d="M7 6h10v2H7zm0 3h10v2H7zm0 3h7v2H7z" />
              </svg>
              <span>Request a quote on WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Secondary Action: Call */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6"
          >
            <a
              href={`tel:${fullPhone.replace(/\s+/g, '')}`}
              className="text-[#29221C] text-[14.5px] font-normal underline underline-offset-4 decoration-[#29221C]/50 hover:decoration-[#29221C] transition-colors duration-150"
            >
              or call {fullPhone}
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Floating Store Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[340px] sm:max-w-[365px]"
        >
          {/* Subtle floating animation wrapper */}
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative rounded-[36px] bg-[#EAF0F6] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12),0_10px_25px_-5px_rgba(0,0,0,0.06),inset_0_1px_2px_rgba(255,255,255,0.9)] border border-white/60 backdrop-blur-sm"
          >
            {/* Top Store Image Container (Clickable to open Google Maps) */}
            <motion.a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="relative h-[210px] w-full rounded-[24px] overflow-hidden group shadow-inner block cursor-pointer"
              aria-label="Open Heaven Furniture Mart in Google Maps"
            >
              <img
                src={storeImg}
                alt="Heaven Furniture Mart Storefront"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Bottom gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between p-4 pb-3.5">
                <div className="text-left pr-2">
                  <h2 className="text-white font-bold text-[17px] tracking-tight leading-snug drop-shadow-sm group-hover:text-amber-200/90 transition-colors">
                    Heaven Furniture Mart
                  </h2>
                  <p className="text-zinc-300 text-xs font-normal mt-0.5">
                    Furniture store
                  </p>
                </div>

                {/* Location Map Pin Button */}
                <div
                  className="w-9 h-9 shrink-0 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#B88B58] group-hover:border-white/40 group-hover:scale-110 transition-all duration-300"
                >
                  <MapPin className="w-4 h-4 fill-white/20 text-white" />
                </div>
              </div>

              {/* Tooltip on hover */}
              <AnimatePresence>
                {showTooltip && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-3 right-3 bg-black/75 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-full pointer-events-none flex items-center gap-1 shadow-lg border border-white/10"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.a>

            {/* Bottom Info Container */}
            <div className="mt-3 bg-white rounded-[22px] p-4 pt-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] border border-slate-100/60 text-left">
              {/* Address Header */}
              <div>
                <h3 className="text-[#24334A] font-bold text-[14px] leading-tight tracking-tight">
                  Agrabad Access Rd, Chattogram
                </h3>
                <p className="font-bengali text-[#64748B] text-[12px] font-medium mt-0.5">
                  হেভেন ফার্নিচার মার্ট
                </p>
              </div>

              {/* Subtle Divider */}
              <div className="border-t border-slate-100 my-3" />

              {/* Details Stats 3 Columns */}
              <div className="grid grid-cols-3 items-center text-center">
                {/* Column 1: Phone */}
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="flex flex-col items-center justify-center group cursor-pointer focus:outline-none"
                  title="Click to copy phone number"
                >
                  <span className="font-bold text-[#334155] text-[12px] sm:text-[13px] tracking-tight group-hover:text-[#B88B58] transition-colors flex items-center gap-0.5">
                    {phoneNumber}
                  </span>
                  <span className="text-[9.5px] font-bold text-[#94A3B8] tracking-wider mt-0.5 uppercase flex items-center gap-1">
                    {copied ? (
                      <span className="text-emerald-600 font-semibold flex items-center gap-0.5">
                        <Check className="w-2.5 h-2.5" /> COPIED
                      </span>
                    ) : (
                      'PHONE'
                    )}
                  </span>
                </button>

                {/* Column 2: Open Time */}
                <div className="flex flex-col items-center justify-center border-x border-slate-100/80 px-1">
                  <span className="font-bold text-[#059669] text-[13px] tracking-tight">
                    9 AM
                  </span>
                  <span className="text-[9.5px] font-bold text-[#94A3B8] tracking-wider mt-0.5 uppercase">
                    OPEN
                  </span>
                </div>

                {/* Column 3: Close Time */}
                <div className="flex flex-col items-center justify-center">
                  <span className="font-bold text-[#C53030] text-[13px] tracking-tight">
                    9:30 PM
                  </span>
                  <span className="text-[9.5px] font-bold text-[#94A3B8] tracking-wider mt-0.5 uppercase">
                    CLOSES
                  </span>
                </div>
              </div>
            </div>

          </motion.div>
        </motion.div>

      </div>
    </main>
  );
}
