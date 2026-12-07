import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ASSETS } from '../data/marklyData';

export function AdventureSection({ onShopNow }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const imgScale = useTransform(smooth, [0, 0.5, 1], [1.14, 1.04, 1]);
  const imgY = useTransform(smooth, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="adventure"
      className="relative z-10 bg-white pb-16 pt-4 md:pb-28 md:pt-12"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-9 px-5 sm:px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
        {/* Image appears below copy on mobile, left column on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 lg:order-1 lg:col-span-6"
        >
          <div className="relative aspect-[5/4.7] w-full overflow-hidden bg-[#ebe5dc]">
            <motion.img
              style={{ scale: imgScale, y: imgY }}
              src={ASSETS.gemstonesImg}
              alt="Natural cabochon gemstones and artisanal textures"
              className="h-full w-full object-cover will-change-transform"
            />
          </div>
        </motion.div>

        {/* Copy appears on top on mobile, right column on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 lg:col-span-6 lg:pl-6"
        >
          <h2 className="font-display text-[clamp(1.6rem,2.85vw,2.45rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-[#111111]">
            Adventure collection is designed to keep up with your dynamic
            lifestyle, offering durability without compromising on style.
          </h2>

          <p className="mt-4 md:mt-5 max-w-[445px] text-[13.5px] leading-[1.68] text-[#666666]">
            Crafted with resilient weaves, thoughtful internal pockets, and
            timeless silhouettes, it moves effortlessly from city streets to
            weekend escapes.
          </p>

          <div className="mt-6 md:mt-7">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onShopNow}
              className="cursor-pointer bg-[#111111] px-7 py-3 text-[12.5px] font-medium tracking-[0.02em] text-white transition-colors hover:bg-[#272727]"
            >
              Shop Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
