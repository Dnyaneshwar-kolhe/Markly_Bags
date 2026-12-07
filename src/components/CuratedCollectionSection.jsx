import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'motion/react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { CURATED_BAGS } from '../data/marklyData';

export function CuratedCollectionSection({ onAddToCart }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeBag = CURATED_BAGS[activeIndex];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 28, mass: 0.25 });
  const scrollRotate = useTransform(smooth, [0, 0.5, 1], [-8, 0, 8]);
  const scrollY = useTransform(smooth, [0, 1], [10, -10]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const hoverRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const hoverRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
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

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + CURATED_BAGS.length) % CURATED_BAGS.length
    );
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % CURATED_BAGS.length);
  };

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="relative z-10 overflow-hidden bg-white py-16 md:py-32"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
            Curated For Every Moment
          </p>
          <h2 className="mx-auto mt-3 max-w-[520px] font-display text-[1.55rem] sm:text-[2rem] lg:text-[2.65rem] font-semibold leading-[1.26] md:leading-[1.16] tracking-[-0.025em] text-[#111111]">
            Explore our carefully curated collections
          </h2>
        </motion.div>

        <div
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          className="perspective-stage group relative mx-auto mt-8 md:mt-10 flex min-h-[300px] sm:min-h-[360px] md:min-h-[420px] w-full max-w-[540px] items-center justify-center rounded-3xl border border-black/[0.05] bg-gradient-to-b from-[#fafafa] to-[#f3f2f0]/75 p-6 shadow-[0_14px_44px_rgba(0,0,0,0.03)] transition-[box-shadow,border-color] duration-500 hover:border-black/[0.11] hover:shadow-[0_26px_64px_rgba(0,0,0,0.08)]"
        >
          {/* Radial gradient ambient tint (zero blur filter cost) */}
          <motion.div
            key={`halo-${activeBag.id}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.16, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-none absolute h-80 w-80 rounded-full"
            style={{
              background: `radial-gradient(circle, ${activeBag.colorHex} 0%, transparent 70%)`,
            }}
          />

          <motion.div
            style={{
              rotateX: hoverRotateX,
              rotateY: hoverRotateY,
            }}
            className="preserve-3d relative flex w-full items-center justify-center"
          >
            <motion.div
              style={{ rotateZ: scrollRotate, y: scrollY }}
              className="preserve-3d relative flex w-full items-center justify-center will-change-transform"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeBag.id}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    scale: 0.88,
                    rotateY: direction * 36,
                    rotateZ: direction * 8,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotateY: 0,
                    rotateZ: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.88,
                    rotateY: direction * -36,
                    rotateZ: direction * -8,
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="preserve-3d relative mx-auto flex items-center justify-center"
                >
                  <motion.img
                    whileHover={{ scale: 1.07, y: -6 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                    src={activeBag.image}
                    alt={activeBag.name}
                    decoding="async"
                    className="mx-auto h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] md:h-[375px] md:w-[375px] object-contain select-none"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Static gradient shadow underneath */}
          <div className="pointer-events-none absolute bottom-7 left-1/2 h-6 w-56 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.16)_0%,transparent_72%)] transition-transform duration-500 group-hover:scale-90" />
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBag.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[13px] leading-[1.7] text-[#666666]">
                  {activeBag.description}
                </p>
                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-display text-[13px] font-semibold text-[#111111]">
                    {activeBag.name} — ${activeBag.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onAddToCart(activeBag)}
                    className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#50210d] underline underline-offset-4 hover:text-[#111111]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Bag
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <motion.button
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onClick={handlePrev}
              aria-label="Previous bag"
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
              aria-label="Next bag"
              className="group flex h-9 w-9 cursor-pointer items-center justify-center border border-black/15 bg-white text-[#111111] shadow-sm transition-colors duration-300 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
