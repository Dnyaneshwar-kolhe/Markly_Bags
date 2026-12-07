import { useRef, useState } from 'react';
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
  const [rotationDeg, setRotationDeg] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    mass: 0.45,
  });

  // Full 360-degree rotation of the front bag driven by scroll
  const bagRotateZ = useTransform(smoothProgress, [0, 0.72, 1], [0, 360, 405]);
  const bagRotateY = useTransform(smoothProgress, [0, 0.2, 0.45, 0.7, 1], [0, 26, -24, 22, 0]);
  const bagRotateX = useTransform(smoothProgress, [0, 0.32, 0.68, 1], [0, 12, -10, 4]);
  const bagScale = useTransform(smoothProgress, [0, 0.36, 0.72, 1], [1, 1.13, 1.03, 0.86]);
  const bagY = useTransform(smoothProgress, [0, 0.4, 0.82, 1], [0, -10, 16, 72]);

  const spotlightScale = useTransform(smoothProgress, [0, 0.45, 1], [1, 1.28, 0.9]);
  const spotlightOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.75, 0.98, 0.4]);
  const shadowScaleX = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [1, 0.72, 1.06, 0.74, 0.82]);
  const sheenRotate = useTransform(smoothProgress, [0, 1], [0, 280]);

  const overlayY = useTransform(smoothProgress, [0, 0.35], [0, -64]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.24, 0.38], [1, 0.35, 0]);
  const overlayScale = useTransform(smoothProgress, [0, 0.35], [1, 0.94]);

  useMotionValueEvent(bagRotateZ, 'change', (latest) => {
    setRotationDeg(Math.min(360, Math.max(0, Math.round(latest))));
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 20,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 20,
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
        <div className="studio-grain pointer-events-none absolute inset-0 opacity-60" />

        <motion.div
          style={{ scale: spotlightScale, opacity: spotlightOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] md:h-[520px] md:w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(218,123,82,0.38)_0%,rgba(130,54,23,0.16)_45%,transparent_72%)] blur-2xl"
        />

        <div className="h-14 md:h-20 shrink-0" />

        {/* Center Stage */}
        <div className="perspective-stage relative flex flex-1 items-center justify-center px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 36, rotateZ: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateZ: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              y: bagY,
              scale: bagScale,
              rotateX: tiltX,
              rotateY: tiltY,
            }}
            className="preserve-3d relative z-10 -mt-12 sm:-mt-10 md:mt-0 flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                rotateZ: bagRotateZ,
                rotateY: bagRotateY,
                rotateX: bagRotateX,
              }}
              className="preserve-3d relative flex items-center justify-center will-change-transform"
            >
              <motion.div
                style={{ rotate: sheenRotate }}
                className="pointer-events-none absolute inset-4 rounded-full border border-t-white/25 border-r-transparent border-b-white/10 border-l-transparent opacity-55"
              />

              <img
                src={ASSETS.heroBagTerracotta}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute h-[300px] w-[300px] sm:h-[370px] sm:w-[370px] md:h-[440px] md:w-[440px] lg:h-[480px] lg:w-[480px] object-contain opacity-30 brightness-50 select-none"
                style={{ transform: 'translateZ(-10px)' }}
              />
              <img
                src={ASSETS.heroBagTerracotta}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute h-[300px] w-[300px] sm:h-[370px] sm:w-[370px] md:h-[440px] md:w-[440px] lg:h-[480px] lg:w-[480px] object-contain opacity-45 brightness-75 select-none"
                style={{ transform: 'translateZ(-5px)' }}
              />

              <img
                src={ASSETS.heroBagTerracotta}
                alt="Markly Terracotta Quilted Crescent Bag"
                className="relative h-[300px] w-[300px] sm:h-[370px] sm:w-[370px] md:h-[440px] md:w-[440px] lg:h-[480px] lg:w-[480px] object-contain drop-shadow-[0_32px_48px_rgba(18,5,1,0.58)] select-none"
                style={{ transform: 'translateZ(6px)' }}
              />
            </motion.div>

            <motion.div
              style={{ scaleX: shadowScaleX }}
              className="pointer-events-none absolute -bottom-2 left-1/2 h-5 w-44 sm:w-56 -translate-x-1/2 rounded-full bg-black/45 blur-xl"
            />
          </motion.div>

          {/* Overlaid Typography & CTA */}
          <motion.div
            style={{
              y: overlayY,
              opacity: overlayOpacity,
              scale: overlayScale,
            }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-end pb-8 sm:pb-12 md:justify-center md:pb-0 md:pt-14 px-5 sm:px-6 text-center"
          >
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.35rem,10vw,6.2rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white drop-shadow-[0_8px_28px_rgba(30,10,2,0.45)]"
              >
                Markly Bags
              </motion.h1>
            </div>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3.5 md:mt-4 max-w-[330px] sm:max-w-[430px] text-[12.5px] sm:text-[13px] md:text-[13.5px] font-normal leading-[1.68] text-white/88 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            >
              Discover bags that elevate your style and simplify your life. From
              timeless classics to modern essentials, find the perfect companion
              for every moment.
            </motion.p>

            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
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
          transition={{ duration: 0.8, delay: 0.55 }}
          className="relative z-20 mx-auto flex w-full max-w-[1380px] items-center justify-center md:justify-between px-6 pb-6 md:px-12 md:pb-8 text-[11px] font-medium tracking-[0.02em] text-white/75"
        >
          <span className="hidden md:inline">Handcrafted Bags with Timeless Style</span>

          <div className="flex items-center gap-4">
            {rotationDeg > 2 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-white/80 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse" />
                {rotationDeg}°
              </span>
            )}
            <a
              href="#sustainability"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#sustainability')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
            >
              <span>Scroll</span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
