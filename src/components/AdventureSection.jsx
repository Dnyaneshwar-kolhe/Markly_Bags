import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ASSETS } from '../data/marklyData';

export function AdventureSection({ onShopNow }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 28, mass: 0.25 });
  const imgScale = useTransform(smooth, [0, 0.5, 1], [1.14, 1.04, 1]);
  const imgY = useTransform(smooth, [0, 1], [-16, 16]);

  return (
    <section
      ref={sectionRef}
      id="adventure"
      className="relative z-10 bg-white pb-16 pt-4 md:pb-28 md:pt-12"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-9 px-5 sm:px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 lg:order-1 lg:col-span-6"
        >
          <div className="group relative aspect-square md:aspect-[5/4.7] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#ebe5dc] shadow-[0_14px_40px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_rgba(0,0,0,0.14)]">
            {/* Scroll parallax wrapper */}
            <motion.div
              style={{ scale: imgScale, y: imgY }}
              className="h-full w-full will-change-transform"
            >
              {/* Hover zoom isolated from scroll MotionValue */}
              <img
                src={ASSETS.gemstonesImg}
                alt="Natural cabochon gemstones and artisanal textures"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 lg:col-span-6 lg:pl-6"
        >
          <h2 className="font-display text-[1.48rem] sm:text-[1.85rem] lg:text-[2.4rem] font-semibold leading-[1.3] md:leading-[1.2] tracking-[-0.025em] text-[#111111]">
            Adventure collection is designed to keep up with your dynamic
            lifestyle, offering durability without compromising on style.
          </h2>

          <p className="mt-4 md:mt-5 max-w-[445px] text-[13.5px] leading-[1.72] text-[#666666]">
            Crafted with resilient weaves, thoughtful internal pockets, and
            timeless silhouettes, it moves effortlessly from city streets to
            weekend escapes.
          </p>

          <div className="mt-6 md:mt-7">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onClick={onShopNow}
              className="group relative cursor-pointer overflow-hidden bg-[#111111] px-7 py-3 text-[12.5px] font-medium tracking-[0.02em] text-white shadow-[0_10px_24px_rgba(0,0,0,0.14)] transition-[background-color,box-shadow] duration-300 hover:bg-[#222222] hover:shadow-[0_16px_34px_rgba(0,0,0,0.24)]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Shop Now</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
