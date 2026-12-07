import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ASSETS, WHY_CHOOSE_SLIDES } from '../data/marklyData';

export function WhyChooseSection() {
  const trackRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalSlides = WHY_CHOOSE_SLIDES.length;
  const currentCards = WHY_CHOOSE_SLIDES[slideIndex];

  const handlePrev = () => {
    const track = trackRef.current;
    if (track && window.innerWidth < 768 && track.scrollLeft > 16) {
      track.scrollBy({ left: -track.clientWidth * 0.78, behavior: 'smooth' });
      return;
    }
    setDirection(-1);
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    const track = trackRef.current;
    if (
      track &&
      window.innerWidth < 768 &&
      track.scrollLeft + track.clientWidth < track.scrollWidth - 16
    ) {
      track.scrollBy({ left: track.clientWidth * 0.78, behavior: 'smooth' });
      return;
    }
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % totalSlides);
    if (track) track.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const Controls = ({ className = '' }) => (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.button
        whileHover={{ scale: 1.06, y: -1 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        onClick={handlePrev}
        aria-label="Previous benefits"
        className="group flex h-9 w-9 cursor-pointer items-center justify-center bg-[#111111] text-white shadow-sm transition-colors duration-300 hover:bg-[#50210d]"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
          strokeWidth={1.75}
        />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.06, y: -1 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        onClick={handleNext}
        aria-label="Next benefits"
        className="group flex h-9 w-9 cursor-pointer items-center justify-center border border-black/15 bg-white text-[#111111] shadow-sm transition-colors duration-300 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
      >
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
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

          <h2 className="font-display text-[1.55rem] sm:text-[2rem] lg:text-[2.45rem] font-semibold leading-[1.24] tracking-[-0.025em] text-[#111111]">
            Why Choose Markly?
          </h2>

          <div className="mt-3.5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-[540px] text-[13.5px] leading-[1.72] text-[#666666]">
              We believe a bag is more than just an accessory; it’s a statement.
              Crafted from sustainable materials and ethical practices, our bags
              combine style, durability, and timeless elegance.
            </p>

            <Controls className="hidden md:flex" />
          </div>
        </motion.div>

        <div
          ref={trackRef}
          className="mt-10 md:mt-14 -mx-5 px-5 py-2 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 overflow-x-auto snap-x snap-mandatory md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slideIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-flow-col auto-cols-[80%] sm:auto-cols-[50%] md:grid-flow-row md:grid-cols-3 gap-4 md:gap-6"
            >
              {currentCards.map((card, idx) => (
                /* Outer motion wrapper handles scroll-in reveal cleanly without hover conflict */
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="snap-start flex"
                >
                  {/* Inner card handles pure CSS hover lift & border shadow */}
                  <div className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-6 sm:p-7 md:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-black/[0.14] hover:shadow-[0_22px_48px_rgba(0,0,0,0.09)]">
                    <span className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-[#50210d] transition-transform duration-500 ease-out group-hover:scale-x-100" />

                    <div className="mb-8 md:mb-10 flex h-28 w-28 items-center justify-center rounded-2xl bg-[#f7f5f3] p-4 transition-colors duration-500 group-hover:bg-[#50210d]/[0.06]">
                      {/* Separate float wrapper from hover scale/rotate */}
                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 4.5 + idx * 0.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-20 w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3 select-none"
                        />
                      </motion.div>
                    </div>

                    <div>
                      <h3 className="font-display text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111111] transition-colors duration-300 group-hover:text-[#50210d]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] leading-[1.7] text-[#666666]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Controls className="mt-8 flex md:hidden" />
      </div>
    </section>
  );
}
