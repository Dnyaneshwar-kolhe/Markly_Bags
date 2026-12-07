import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/marklyData';
import { MarklyLogo } from './MarklyLogo';

export function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 1.45;
      setScrolled(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-black/8 py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
            : 'bg-transparent py-4 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-6 md:px-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="focus:outline-none"
            aria-label="Markly Home"
          >
            <MarklyLogo variant={scrolled ? 'dark' : 'light'} />
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`group relative text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 ${
                  scrolled
                    ? 'text-[#222222]/80 hover:text-[#111111]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[1.5px] w-0 transition-all duration-300 group-hover:w-full ${
                    scrolled ? 'bg-[#111111]' : 'bg-white'
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={onOpenCart}
              aria-label="Open shopping bag"
              className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 cursor-pointer ${
                scrolled
                  ? 'text-[#111111] hover:bg-black/5'
                  : 'text-white hover:bg-white/10'
              } ${cartCount === 0 ? 'hidden md:inline-flex' : 'inline-flex'}`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                      scrolled
                        ? 'bg-[#50210d] text-white'
                        : 'bg-white text-[#50210d]'
                    }`}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className={`md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                scrolled ? 'text-[#111111]' : 'text-white'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-0 z-40 bg-[#50210d] pt-24 pb-8 px-6 text-white shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-display text-2xl font-semibold tracking-tight text-white/90 hover:text-white"
                >
                  {link.label}
                </motion.a>
              ))}

              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-white py-3 text-[13px] font-semibold text-[#111111]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Shopping Bag {cartCount > 0 ? `(${cartCount})` : ''}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
