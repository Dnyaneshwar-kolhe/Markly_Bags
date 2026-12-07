import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { FOOTER_COLUMNS, NAV_LINKS } from '../data/marklyData';
import { MarklyLogo } from './MarklyLogo';

export function Footer({ onOpenCart }) {
  const [activeModal, setActiveModal] = useState(null);

  const socialLinks = [
    {
      label: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
      ),
    },
    {
      label: 'X',
      href: 'https://x.com',
      icon: (
        <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
      ),
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <path d="M7.5 2H16.5C19.5376 2 22 4.46243 22 7.5V16.5C22 19.5376 19.5376 22 16.5 22H7.5C4.46243 22 2 19.5376 2 16.5V7.5C2 4.46243 4.46243 2 7.5 2ZM7.6 4C5.61177 4 4 5.61177 4 7.6V16.4C4 18.3882 5.61177 20 7.6 20H16.4C18.3882 20 20 18.3882 20 16.4V7.6C20 5.61177 18.3882 4 16.4 4H7.6ZM17.25 5.5C17.9404 5.5 18.5 6.05964 18.5 6.75C18.5 7.44036 17.9404 8 17.25 8C16.5596 8 16 7.44036 16 6.75C16 6.05964 16.5596 5.5 17.25 5.5ZM12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7ZM12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9Z" />
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: (
        <path d="M6.94 5C6.93974 5.53043 6.72877 6.03904 6.35351 6.41394C5.97825 6.78883 5.46943 6.9993 4.939 6.999C4.40857 6.99874 3.89996 6.78777 3.52506 6.41251C3.15017 6.03725 2.9397 5.52843 2.94 4.998C2.94026 4.46757 3.15123 3.95896 3.52649 3.58406C3.90175 3.20917 4.41057 2.9987 4.941 2.999C5.47143 2.99926 5.98004 3.21023 6.35494 3.58549C6.72983 3.96075 6.9403 4.46957 6.94 5ZM7 8.48H3V21H7V8.48ZM13.32 8.48H9.34V21H13.28V14.43C13.28 10.77 18.05 10.43 18.05 14.43V21H22V13.07C22 6.9 14.94 7.13 13.28 10.16L13.32 8.48Z" />
      ),
    },
    {
      label: 'YouTube',
      href: 'https://youtube.com',
      icon: (
        <path d="M21.543 6.498C22 8.28 22 12 22 12C22 12 22 15.72 21.543 17.502C21.289 18.487 20.546 19.262 19.605 19.524C17.896 20 12 20 12 20C12 20 6.107 20 4.395 19.524C3.45 19.258 2.708 18.484 2.457 17.502C2 15.72 2 12 2 12C2 12 2 8.28 2.457 6.498C2.711 5.513 3.454 4.738 4.395 4.476C6.107 4 12 4 12 4C12 4 17.896 4 19.605 4.476C20.55 4.742 21.292 5.516 21.543 6.498ZM10 15.5L16 12L10 8.5V15.5Z" />
      ),
    },
  ];

  const scrollToTarget = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    if (item.action === 'cart') {
      onOpenCart?.();
      return;
    }
    if (item.isSitemap) {
      setActiveModal({ isSitemap: true });
      return;
    }
    if (item.modal) {
      setActiveModal(item.modal);
      return;
    }
    scrollToTarget(item.href);
  };

  return (
    <>
      <footer className="relative z-10 bg-[#fdfdfd] pt-10 pb-6 md:pt-12 md:pb-8">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#home');
                }}
                aria-label="Back to top"
                className="inline-block"
              >
                <MarklyLogo variant="dark" />
              </a>
              <p className="mt-2.5 max-w-[290px] text-[12px] leading-[1.6] text-[#666666]">
                We craft architectural, sustainably sourced bags designed for
                everyday poise. Thoughtfully constructed with recycled textiles
                and artisanal attention to detail.
              </p>
            </div>

            {/* 3 columns on row 1 + Legal below on mobile; 4 columns on sm/desktop */}
            <div className="grid grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-4 sm:gap-x-6 lg:col-span-8 lg:pl-12">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h4 className="font-display text-[12px] font-semibold text-[#111111]">
                    {col.heading}
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item)}
                          className="inline-block text-[12px] text-[#666666] transition-colors hover:text-[#111111] hover:underline underline-offset-4"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 md:mt-10 flex flex-col items-center justify-between gap-3.5 border-t border-black/8 pt-5 sm:flex-row">
            <p className="order-2 sm:order-1 text-center sm:text-left text-[11.5px] text-[#777777]">
              © 2026 Markly Bags. All rights reserved.
            </p>

            <div className="order-1 sm:order-2 flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -2, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-white transition-colors hover:bg-[#50210d]"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {social.icon}
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Footer Info / Sitemap Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[520px] bg-white p-6 md:p-8 shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/5 text-[#111111] hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>

              {activeModal.isSitemap ? (
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#50210d]">
                    Navigation
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#111111]">
                    Sitemap
                  </h3>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      ...NAV_LINKS,
                      { label: 'Sustainability', href: '#sustainability' },
                      { label: 'Why Choose Markly', href: '#why-choose' },
                      { label: 'Shopping Bag', href: '#orders', action: 'cart' },
                    ].map((entry) => (
                      <button
                        key={entry.label}
                        onClick={() => {
                          setActiveModal(null);
                          if (entry.action === 'cart') {
                            onOpenCart?.();
                          } else {
                            scrollToTarget(entry.href);
                          }
                        }}
                        className="flex cursor-pointer items-center justify-between border border-black/10 px-3.5 py-2.5 text-left text-[13px] font-medium text-[#111111] transition-colors hover:border-[#50210d] hover:text-[#50210d]"
                      >
                        <span>{entry.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#50210d]">
                    {activeModal.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#111111]">
                    {activeModal.title}
                  </h3>
                  <div className="mt-4 space-y-3 text-[13.5px] leading-[1.7] text-[#555555]">
                    {activeModal.body.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
