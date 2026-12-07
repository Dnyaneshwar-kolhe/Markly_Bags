import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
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

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const scrollRotate = useTransform(smooth, [0, 0.5, 1], [-10, 0, 10]);
  const scrollY = useTransform(smooth, [0, 1], [24, -24]);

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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
            Curated For Every Moment
          </p>
          <h2 className="mx-auto mt-3 max-w-[520px] font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#111111]">
            Explore our carefully curated collections
          </h2>
        </motion.div>

        <div className="perspective-stage relative mx-auto mt-10 flex min-h-[340px] md:min-h-[430px] max-w-[540px] flex-col items-center justify-center">
          <motion.div
            style={{ rotateZ: scrollRotate, y: scrollY }}
            className="preserve-3d relative flex w-full items-center justify-center"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeBag.id}
                custom={direction}
                initial={{
                  opacity: 0,
                  scale: 0.86,
                  rotateY: direction * 35,
                  rotateZ: direction * 10,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotateY: 0,
                  rotateZ: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.86,
                  rotateY: direction * -35,
                  rotateZ: direction * -10,
                }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.04, y: -6 }}
                className="preserve-3d relative flex flex-col items-center justify-center"
              >
                <img
                  src={activeBag.image}
                  alt={activeBag.name}
                  className="h-[290px] w-[290px] sm:h-[360px] sm:w-[360px] md:h-[410px] md:w-[410px] object-contain drop-shadow-[0_26px_38px_rgba(17,17,17,0.16)] select-none"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <div className="mt-4 flex items-center gap-2.5">
            {CURATED_BAGS.map((bag, idx) => (
              <button
                key={bag.id}
                onClick={() => {
                  setDirection(idx > activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                aria-label={`Select ${bag.name}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-7 opacity-100'
                    : 'w-2.5 opacity-40 hover:opacity-75'
                }`}
                style={{ backgroundColor: bag.colorHex }}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBag.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-[12.5px] leading-[1.65] text-[#666666]">
                  {activeBag.description}
                </p>
                <div className="mt-3 flex items-center gap-4">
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
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={handlePrev}
              aria-label="Previous bag"
              className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[#111111] text-white transition-colors hover:bg-[#2a2a2a]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleNext}
              aria-label="Next bag"
              className="flex h-9 w-9 cursor-pointer items-center justify-center border border-black/15 bg-white text-[#111111] transition-colors hover:border-black/40"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

