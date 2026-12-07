import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ASSETS } from '../data/marklyData';

export function SustainabilitySection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const bagRotate = useTransform(smooth, [0, 0.5, 1], [-12, 0, 14]);
  const bagRotateY = useTransform(smooth, [0, 0.5, 1], [-18, 0, 18]);
  const bagY = useTransform(smooth, [0, 1], [28, -28]);

  return (
    <section
      ref={sectionRef}
      id="sustainability"
      className="relative z-10 bg-white py-16 md:py-28"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 px-5 sm:px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:pr-6"
        >
          <div className="mb-4 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
            <span>Sustainability</span>
          </div>

          <h2 className="font-display text-[clamp(1.7rem,2.95vw,2.55rem)] font-semibold leading-[1.18] tracking-[-0.028em] text-[#111111]">
            We believe in fashion that cares for the planet. Our commitment to
            sustainability goes beyond creating stylish bags – it’s about making
            a positive impact
          </h2>

          <p className="mt-6 max-w-[445px] text-[13.5px] leading-[1.68] text-[#666666]">
            Crafted with eco-conscious materials and ethical craftsmanship, every
            Markly bag is designed to last for years while minimizing our
            footprint on the earth.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="perspective-stage group relative flex aspect-square w-full items-center justify-center overflow-hidden bg-[#f6f6f6] p-8 md:p-12">
            <motion.div
              style={{
                rotateZ: bagRotate,
                rotateY: bagRotateY,
                y: bagY,
              }}
              whileHover={{ scale: 1.05, rotateZ: 4 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              className="preserve-3d relative flex h-full w-full items-center justify-center will-change-transform"
            >
              <img
                src={ASSETS.bagBlack}
                alt="Markly Obsidian Wave Crescent Bag"
                className="max-h-[82%] max-w-[82%] object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.16)] select-none"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

