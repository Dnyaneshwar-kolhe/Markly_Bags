import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Check } from 'lucide-react';
import { ASSETS } from '../data/marklyData';

export function NewsletterSection() {
  const sectionRef = useRef(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const bgY = useTransform(smooth, [0, 1], ['-8%', '8%']);
  const bgScale = useTransform(smooth, [0, 0.5, 1], [1.12, 1.06, 1.12]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      ref={sectionRef}
      id="newsletter"
      className="relative z-10 overflow-hidden bg-[#2b231b] py-20 md:py-36"
    >
      <motion.img
        style={{ y: bgY, scale: bgScale }}
        src={ASSETS.newsletterBg}
        alt="Markly leather satchel editorial"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[28%_center] md:object-center will-change-transform"
      />

      {/* Mobile vertical scrim + Desktop horizontal scrim */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,12,9,0.58) 0%, rgba(16,12,9,0.68) 60%, rgba(16,12,9,0.78) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(16,12,9,0.18) 0%, rgba(16,12,9,0.52) 48%, rgba(16,12,9,0.82) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1260px] grid-cols-1 px-5 sm:px-6 md:px-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:col-start-7"
        >
          <h2 className="font-display text-[clamp(1.65rem,3vw,2.55rem)] font-semibold leading-[1.18] tracking-[-0.028em] text-white">
            Join the Markly Community — Subscribe to Our Newsletter
          </h2>

          <p className="mt-4 max-w-[440px] text-[13px] leading-[1.65] text-white/85">
            Receive first access to limited seasonal drops, sustainable
            material stories, and private invitations from our studio.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-7 inline-flex items-center gap-2.5 bg-white/15 px-5 py-3.5 text-[13px] font-medium text-white backdrop-blur-md border border-white/25"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#111111]">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <span>Welcome to the Markly Community. Check your inbox soon.</span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-7 flex max-w-[470px] flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                aria-label="Email address"
                className="w-full flex-1 border border-white/25 bg-black/35 px-4 py-3 text-[13px] text-white placeholder:text-white/60 backdrop-blur-md transition-colors focus:border-white focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="w-full sm:w-auto cursor-pointer bg-white px-7 py-3 text-[12.5px] font-semibold tracking-[0.02em] text-[#111111] transition-colors hover:bg-white/90"
              >
                Subscribe
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
