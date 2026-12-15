import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faq';
import { accordionVariants, sectionReveal } from '../animations/motionVariants';

export default function FAQ() {
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="text-center space-y-3"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
            Questions & Clarity
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#654558]">
            Answers about Couples Health Cafe, our books, external seller links, and
            educational resources.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3.5">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl glass-panel border border-[#FDB6E2]/65 overflow-hidden card-elevated"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-[var(--font-display)] text-lg font-bold text-[#301024]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-[#FDB6E2] text-[#780247]"
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      variants={accordionVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-[#654558] border-t border-[#FDB6E2]/35 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
