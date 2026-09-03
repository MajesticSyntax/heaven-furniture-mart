import React from 'react';
import { motion } from 'motion/react';
import portraitImg from '../assets/images/regenerated_image_1788195220021.jpg';

export interface TestimonialData {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  imageSrc: string;
}

const testimonialData: TestimonialData = {
  quote:
    'At Heaven Furniture Mart, we believe furniture is more than just function; it is a reflection of lifestyle, taste, and comfort. Every piece we create is designed to bring lasting elegance into the homes of our clients.',
  author: 'Abul Kalam Bhuiyan',
  role: 'MD',
  company: 'Heaven Furniture Mart',
  rating: 5,
  imageSrc: portraitImg,
};

export const TestimonialCard: React.FC = () => {
  return (
    <section id="testimonial-section" className="w-full min-h-screen bg-neutral-900/5 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle top & bottom vignette/shadow to replicate exact environment framing */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/15 via-black/5 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/15 via-black/5 to-transparent pointer-events-none" />

      {/* Main Container */}
      <motion.div
        id="testimonial-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.07)] p-8 sm:p-12 md:p-16 lg:p-20 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Quote Icon + Text Block */}
          <div className="lg:col-span-7 flex items-start gap-6 sm:gap-8">
            
            {/* Circular Quote Icon Badge */}
            <motion.div
              id="quote-icon-badge"
              initial={{ scale: 0, opacity: 0, rotate: -20 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ scale: 1.08, rotate: 5 }}
              className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center justify-center text-gray-900 transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] cursor-default"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 fill-gray-900"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </motion.div>

            {/* Content Body */}
            <div className="flex-1 space-y-6 pt-1">
              
              {/* Star Rating */}
              <div id="star-rating" className="flex items-center gap-1.5">
                {[...Array(testimonialData.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -30 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.35 + i * 0.08,
                      ease: [0.34, 1.56, 0.64, 1],
                    }}
                    whileHover={{ scale: 1.25, rotate: 12 }}
                    className="cursor-default"
                  >
                    <svg
                      className="w-5 h-5 fill-[#b98a53] text-[#b98a53]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </motion.div>
                ))}
              </div>

              {/* Quote Statement */}
              <motion.p
                id="testimonial-quote"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
                className="text-gray-700 text-base sm:text-lg md:text-[1.125rem] leading-relaxed font-normal tracking-normal max-w-xl"
              >
                {testimonialData.quote}
              </motion.p>

              {/* Author & Role Signature */}
              <motion.div
                id="testimonial-author-meta"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
                className="pt-2 flex flex-wrap items-baseline gap-x-2 text-sm sm:text-base"
              >
                <span className="font-semibold text-gray-900 tracking-tight">
                  {testimonialData.author}
                </span>
                <span className="text-gray-400 font-normal">
                  {testimonialData.role}, {testimonialData.company}
                </span>
              </motion.div>

            </div>
          </div>

          {/* Right Column: Portrait Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              id="portrait-container"
              initial={{ opacity: 0, scale: 0.92, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.02 }}
              className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] aspect-square rounded-[36px] sm:rounded-[44px] lg:rounded-[48px] overflow-hidden shadow-2xl bg-neutral-900 ring-1 ring-black/5 group cursor-pointer"
            >
              <img
                id="executive-portrait-image"
                src={testimonialData.imageSrc}
                alt={`${testimonialData.author} - ${testimonialData.role}, ${testimonialData.company}`}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Subtle inner border lighting */}
              <div className="absolute inset-0 rounded-[36px] sm:rounded-[44px] lg:rounded-[48px] ring-1 ring-inset ring-white/10 pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};
