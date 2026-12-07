import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ASSETS } from '../data/marklyData';

export function OccasionSection({ onShopNow }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 85, damping: 22 });
  const pinkBagRotate = useTransform(smooth, [0, 0.5, 1], [-18, 2, 22]);
  const pinkBagY = useTransform(smooth, [0, 1], [36, -36]);
  const pinkBagScale = useTransform(smooth, [0, 0.5, 1], [0.96, 1.04, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-[#7f2e3d] pt-16 pb-0 md:py-28 lg:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 22% 55%, rgba(220,178,180,0.22) 0%, transparent 55%)',
        }}
      />

      <div className="relative mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 px-5 sm:px-6 md:px-12 lg:grid-cols-12">
        {/* Pink bag: below copy on mobile (bleeding bottom-right), left-bleeding on desktop */}
        <div className="order-2 lg:order-1 relative min-h-[280px] sm:min-h-[360px] lg:col-span-6 lg:min-h-[460px] flex items-end justify-end lg:block">
          <motion.div
            style={{
              rotateZ: pinkBagRotate,
              y: pinkBagY,
              scale: pinkBagScale,
            }}
            className="relative -right-[14%] sm:-right-[6%] lg:right-auto lg:-left-[24%] -bottom-6 lg:bottom-auto flex items-center justify-center will-change-transform"
          >
            <img
              src={ASSETS.bagPink}
              alt="Markly Blush Studded Crescent Bag"
              className="w-[330px] sm:w-[440px] md:w-[540px] lg:w-[640px] max-w-none object-contain drop-shadow-[0_28px_48px_rgba(32,6,12,0.45)] select-none"
            />
          </motion.div>
        </div>

        {/* Copy + full-width mobile CTA: on top on mobile, right column on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 relative z-10 lg:col-span-6 lg:pl-6"
        >
          <h2 className="font-display text-[clamp(1.65rem,2.9vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-white">
            Whether you’re seeking classic sophistication, urban chic, or a
            companion for you, Markly has the perfect bag for every occasion.
          </h2>

          <p className="mt-5 md:mt-6 max-w-[430px] text-[13.5px] leading-[1.68] text-white/80">
            Explore silhouettes tailored for effortless elegance, crafted to
            complement every chapter of your daily routine.
          </p>

          <div className="mt-7 md:mt-8">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onShopNow}
              className="w-full sm:w-auto cursor-pointer bg-white px-7 py-3.5 sm:py-3 text-[12.5px] font-semibold tracking-[0.02em] text-[#111111] shadow-[0_12px_28px_rgba(0,0,0,0.2)] transition-shadow hover:shadow-[0_16px_36px_rgba(0,0,0,0.3)]"
            >
              Shop Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
