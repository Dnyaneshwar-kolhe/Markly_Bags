import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
} from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { ASSETS } from '../data/marklyData';

export function HeroSection({ onShopNow }) {
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const degTextRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.25,
  });

  // Full 360-degree rotation of the front bag driven by scroll
  const bagRotateZ = useTransform(smoothProgress, [0, 0.72, 1], [0, 360, 405]);
  const bagRotateY = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0, 22, 0, -22, 0]);
  const bagScale = useTransform(smoothProgress, [0, 0.36, 0.72, 1], [1, 1.1, 1.02, 0.88]);
  const bagY = useTransform(smoothProgress, [0, 0.45, 0.85, 1], [0, -8, 14, 60]);

  const spotlightScale = useTransform(smoothProgress, [0, 0.45, 1], [1, 1.2, 0.92]);
  const shadowScaleX = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [1, 0.72, 1.06, 0.74, 0.82]);

  const overlayY = useTransform(smoothProgress, [0, 0.35], [0, -56]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.24, 0.38], [1, 0.35, 0]);

  // Direct DOM update avoids React re-renders on every scroll frame
  useMotionValueEvent(bagRotateZ, 'change', (latest) => {
    const deg = Math.min(360, Math.max(0, Math.round(latest)));
    if (badgeRef.current && degTextRef.current) {
      badgeRef.current.style.opacity = deg > 2 ? '1' : '0';
      degTextRef.current.textContent = `${deg}°`;
    }
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 22,
  });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative h-[165vh] md:h-[185vh] bg-[#50210d]"
    >
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, #733015 0%, #50210d 54%, #3c1607 100%)',
        }}
      >
        <div className="studio-grain pointer-events-none absolute inset-0 opacity-50" />

        {/* Zero-blur radial gradient spotlight (pure GPU fill, 0ms filter cost) */}
        <motion.div
          style={{ scale: spotlightScale }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(218,123,82,0.34)_0%,rgba(130,54,23,0.14)_42%,transparent_70%)] will-change-transform"
        />

        <div className="h-14 md:h-20 shrink-0" />

        {/* Center Stage */}
        <div className="perspective-stage relative flex flex-1 items-center justify-center px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 28, rotateZ: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateZ: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            style={{
              y: bagY,
              scale: bagScale,
              rotateX: tiltX,
              rotateY: tiltY,
            }}
            className="preserve-3d relative z-10 -mt-12 sm:-mt-10 md:mt-0 flex items-center justify-center will-change-transform"
          >
            <motion.div
              style={{
                rotateZ: bagRotateZ,
                rotateY: bagRotateY,
              }}
              className="preserve-3d relative flex items-center justify-center will-change-transform"
            >
              <img
                src={ASSETS.heroBagTerracotta}
                alt="Markly Terracotta Quilted Crescent Bag"
                decoding="async"
                className="relative h-[300px] w-[300px] sm:h-[370px] sm:w-[370px] md:h-[440px] md:w-[440px] lg:h-[480px] lg:w-[480px] object-contain select-none"
              />
            </motion.div>

            {/* Gradient floor shadow (no CSS blur filter) */}
            <motion.div
              style={{ scaleX: shadowScaleX }}
              className="pointer-events-none absolute -bottom-3 left-1/2 h-8 w-56 sm:w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,4,1,0.55)_0%,transparent_70%)] will-change-transform"
            />
          </motion.div>

          {/* Overlaid Typography & CTA */}
          <motion.div
            style={{
              y: overlayY,
              opacity: overlayOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-end pb-8 sm:pb-12 md:justify-center md:pb-0 md:pt-14 px-5 sm:px-6 text-center will-change-transform"
          >
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.35rem,10vw,6.2rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white drop-shadow-[0_6px_20px_rgba(30,10,2,0.4)]"
              >
                Markly Bags
              </motion.h1>
            </div>

            <motion.p
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3.5 md:mt-4 max-w-[330px] sm:max-w-[430px] text-[12.5px] sm:text-[13px] md:text-[13.5px] font-normal leading-[1.68] text-white/88"
            >
              Discover bags that elevate your style and simplify your life. From
              timeless classics to modern essentials, find the perfect companion
              for every moment.
            </motion.p>

            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto mt-5 md:mt-6"
            >
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                onClick={onShopNow}
                className="group relative cursor-pointer overflow-hidden bg-white px-7 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-[#111111] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.42)]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#50210d]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Shop Now</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Hero Meta Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45 }}
          className="relative z-20 mx-auto flex w-full max-w-[1380px] items-center justify-center md:justify-between px-6 pb-6 md:px-12 md:pb-8 text-[11px] font-medium tracking-[0.02em] text-white/75"
        >
          <span className="hidden md:inline">Handcrafted Bags with Timeless Style</span>

          <div className="flex items-center gap-4">
            <span
              ref={badgeRef}
              style={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/85 transition-opacity duration-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              <span ref={degTextRef}>0°</span>
            </span>
            <a
              href="#sustainability"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#sustainability')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
