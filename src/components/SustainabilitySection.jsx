import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'motion/react';
import { ASSETS } from '../data/marklyData';

export function SustainabilitySection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const bagRotate = useTransform(smooth, [0, 0.5, 1], [-10, 0, 12]);
  const bagRotateY = useTransform(smooth, [0, 0.5, 1], [-16, 0, 16]);
  const bagY = useTransform(smooth, [0, 1], [12, -12]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const hoverRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const hoverRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 20,
  });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="sustainability"
      className="relative z-10 bg-white py-16 md:py-28"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 px-5 sm:px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:pr-6"
        >
          <div className="mb-4 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
            <span>Sustainability</span>
          </div>

          <h2 className="font-display text-[1.48rem] sm:text-[1.85rem] lg:text-[2.45rem] font-semibold leading-[1.3] md:leading-[1.2] tracking-[-0.025em] text-[#111111]">
            We believe in fashion that cares for the planet. Our commitment to
            sustainability goes beyond creating stylish bags – it’s about making
            a positive impact
          </h2>

          <p className="mt-5 md:mt-6 max-w-[445px] text-[13.5px] leading-[1.72] text-[#666666]">
            Crafted with eco-conscious materials and ethical craftsmanship, every
            Markly bag is designed to last for years while minimizing our
            footprint on the earth.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className="perspective-stage group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-black/[0.06] bg-gradient-to-br from-[#f8f8f8] to-[#efefef] p-8 sm:p-10 md:p-12 shadow-[0_14px_40px_rgba(0,0,0,0.04)] transition-[box-shadow,border-color] duration-500 hover:border-black/[0.12] hover:shadow-[0_28px_64px_rgba(0,0,0,0.10)]"
          >
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

            <div className="pointer-events-none absolute inset-12 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Layer 1: Pointer 3D tilt */}
            <motion.div
              style={{
                rotateX: hoverRotateX,
                rotateY: hoverRotateY,
              }}
              className="preserve-3d relative flex h-full w-full items-center justify-center"
            >
              {/* Layer 2: Scroll-linked rotation & Y parallax */}
              <motion.div
                style={{
                  rotateZ: bagRotate,
                  rotateY: bagRotateY,
                  y: bagY,
                }}
                className="preserve-3d relative flex h-full w-full items-center justify-center will-change-transform"
              >
                {/* Layer 3: Hover scale & lift (completely isolated from scroll Y) */}
                <motion.img
                  whileHover={{ scale: 1.07, y: -8 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  src={ASSETS.bagBlack}
                  alt="Markly Obsidian Wave Crescent Bag"
                  className="h-[78%] w-[78%] object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.16)] select-none"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
