import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ASSETS, WHY_CHOOSE_SLIDES } from '../data/marklyData';

export function WhyChooseSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalSlides = WHY_CHOOSE_SLIDES.length;
  const currentCards = WHY_CHOOSE_SLIDES[slideIndex];

  const handlePrev = () => {
    setDirection(-1);
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  };

  const Controls = ({ className = '' }) => (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={handlePrev}
        aria-label="Previous benefits"
        className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[#111111] text-white transition-colors hover:bg-[#2a2a2a]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={handleNext}
        aria-label="Next benefits"
        className="flex h-9 w-9 cursor-pointer items-center justify-center border border-black/15 bg-white text-[#111111] transition-colors hover:border-black/40"
      >
        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
      </motion.button>
    </div>
  );

  return (
    <section
      id="why-choose"
      className="relative z-10 overflow-hidden bg-[#f5f5f5] py-16 md:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#111111] p-1">
            <img
              src={ASSETS.marklyLogo}
              alt=""
              aria-hidden="true"
              className="h-3.5 w-3.5 object-contain"
            />
          </div>

          <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold tracking-[-0.028em] text-[#111111]">
            Why Choose Markly?
          </h2>

          <div className="mt-3.5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-[540px] text-[13.5px] leading-[1.65] text-[#666666]">
              We believe a bag is more than just an accessory; it’s a statement.
              Crafted from sustainable materials and ethical practices, our bags
              combine style, durability, and timeless elegance.
            </p>

            {/* Desktop arrows */}
            <Controls className="hidden md:flex" />
          </div>
        </motion.div>

        {/* Horizontal snap-scroll peek on mobile; clean 3-column divided grid on md+ */}
        <div className="mt-10 md:mt-14 -mx-5 px-5 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 overflow-x-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slideIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-flow-col auto-cols-[78%] sm:auto-cols-[48%] md:grid-flow-row md:grid-cols-3 divide-x divide-black/10"
            >
              {currentCards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`group flex flex-col justify-between ${
                    idx === 0
                      ? 'pr-6 md:pr-10'
                      : idx === 1
                      ? 'px-6 md:px-10'
                      : 'pl-6 md:pl-10'
                  }`}
                >
                  <div className="mb-10 md:mb-12 flex h-28 md:h-32 items-center">
                    <motion.img
                      whileHover={{ y: -6, rotate: -4, scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                      src={card.image}
                      alt={card.title}
                      className="h-20 md:h-24 w-auto object-contain select-none"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#111111]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.65] text-[#666666]">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile arrows below cards */}
        <Controls className="mt-8 flex md:hidden" />
      </div>
    </section>
  );
}
