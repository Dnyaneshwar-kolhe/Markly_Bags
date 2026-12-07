import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { TREND_ARTICLES } from '../data/marklyData';

export function LatestTrendsSection() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <>
      <section id="trends" className="relative z-10 bg-white pb-20 pt-6 md:pb-32">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 md:mb-10"
          >
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
              <span className="h-1.5 w-1.5 rounded-full bg-black/25" />
            </div>
            <h2 className="font-display text-[1.55rem] sm:text-[2rem] lg:text-[2.45rem] font-semibold leading-[1.24] tracking-[-0.025em] text-[#111111]">
              The Latest Trends
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
            {TREND_ARTICLES.map((article, idx) => (
              /* Outer motion wrapper handles scroll-in reveal cleanly without hover conflict */
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <article
                  onClick={() => setSelectedArticle(article)}
                  className="group cursor-pointer rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-2 hover:border-black/[0.14] hover:shadow-[0_24px_54px_rgba(0,0,0,0.10)]"
                >
                  <div className="relative aspect-square md:aspect-[427/410] w-full overflow-hidden rounded-xl bg-[#f2f2f2]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-white text-[#111111] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="px-1 pt-4 pb-1">
                    <h3 className="font-display text-[15.5px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#111111] transition-colors duration-300 group-hover:text-[#50210d]">
                      {article.title}
                    </h3>

                    <p className="mt-2 text-[12.5px] leading-[1.68] text-[#666666]">
                      {article.excerpt}
                    </p>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedArticle(article);
                      }}
                      className="mt-3.5 inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#111111] underline underline-offset-4 transition-colors duration-300 group-hover:text-[#50210d]"
                    >
                      <span>Read More</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </button>
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-[660px] overflow-y-auto bg-white p-6 md:p-8 shadow-2xl"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/5 text-[#111111] transition-colors hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#50210d]">
                <span>{selectedArticle.category}</span>
                <span>•</span>
                <span className="text-[#777777]">{selectedArticle.readTime}</span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#111111]">
                {selectedArticle.title}
              </h3>

              <div className="my-6 aspect-[16/10] w-full overflow-hidden bg-[#f2f2f2]">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-4 text-[14.5px] leading-[1.75] text-[#444444]">
                {selectedArticle.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
