import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ASSETS } from '../data/marklyData';

export function OccasionSection({ onShopNow }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 85, damping: 24 });
  const pinkBagRotate = useTransform(smooth, [0, 0.5, 1], [-10, 0, 10]);
  const pinkBagY = useTransform(smooth, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-[#7f2e3d] pt-16 pb-0 lg:py-0 lg:min-h-[620px] xl:min-h-[680px] flex items-center"
    >
      {/* Subtle ambient glow behind bag */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 20% 60%, rgba(220,178,180,0.22) 0%, transparent 55%)',
        }}
      />

      {/* Desktop left-and-bottom bleeding oversized blush bag */}
      <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[52%] overflow-visible">
        <motion.div
          style={{ rotateZ: pinkBagRotate, y: pinkBagY }}
          className="absolute -left-[120px] xl:-left-[90px] -bottom-[150px] xl:-bottom-[175px] will-change-transform"
        >
          <motion.img
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            src={ASSETS.bagPink}
            alt="Markly Blush Studded Crescent Bag"
            className="pointer-events-auto w-[680px] xl:w-[760px] max-w-none object-contain drop-shadow-[0_28px_48px_rgba(32,6,12,0.42)] select-none"
          />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 sm:px-6 md:px-12 lg:grid-cols-12 lg:py-24">
        {/* Right-half editorial copy matching uploaded design */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:col-start-7"
        >
          <h2 className="font-display text-[1.5rem] sm:text-[1.9rem] lg:text-[2.35rem] xl:text-[2.6rem] font-semibold leading-[1.28] lg:leading-[1.18] tracking-[-0.025em] text-white">
            Whether you’re seeking classic sophistication, urban chic, or a
            companion for you, Markly has the perfect bag for every occasion.
          </h2>

          {/* Indented sub-copy + Shop Now block on desktop */}
          <div className="mt-8 md:mt-12 lg:ml-36 xl:ml-44 max-w-[320px]">
            <p className="text-[12.5px] sm:text-[13px] leading-[1.68] text-white/85">
              Discover our current best-sellers and customer favorites. Each
              product is a testament to Markly’s commitment to combining style,
              durability, and functionality.
            </p>

            <div className="mt-6">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                onClick={onShopNow}
                className="group relative w-full sm:w-auto cursor-pointer overflow-hidden bg-white px-7 py-3.5 sm:py-3 text-[12.5px] font-semibold tracking-[0.02em] text-[#111111] shadow-[0_12px_28px_rgba(0,0,0,0.2)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.34)]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#7f2e3d]/12 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Shop Now</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Mobile/tablet centered blush bag below copy */}
        <div className="lg:hidden relative flex items-end justify-center pt-2">
          <motion.div
            style={{ rotateZ: pinkBagRotate, y: pinkBagY }}
            className="relative flex items-center justify-center will-change-transform"
          >
            <img
              src={ASSETS.bagPink}
              alt="Markly Blush Studded Crescent Bag"
              className="h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] object-contain drop-shadow-[0_24px_40px_rgba(32,6,12,0.45)] select-none"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
