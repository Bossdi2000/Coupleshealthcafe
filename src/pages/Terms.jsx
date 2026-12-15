import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { pageTransition } from '../animations/motionVariants';

export default function Terms() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title="Terms and Conditions"
        path="/terms"
        description="Terms and Conditions for using the Couples Health Cafe educational and book-discovery website."
      />

      <section className="pt-32 pb-20 bg-[#FDF4FD] editorial-mesh">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-white border border-[#FDB6E2]/70 p-7 sm:p-12 card-elevated space-y-6">
            <div className="space-y-2 border-b border-[#FDB6E2]/50 pb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">
                Legal Information
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#301024]">
                Terms & Conditions
              </h1>
              <p className="text-xs text-[#654558]">
                Template terms — review and customize with Couples Health Cafe’s official
                business terms prior to public launch.
              </p>
            </div>

            <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#654558]">
              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">1. Educational Purpose</h2>
                <p>
                  All books, descriptions, and articles presented on Couples Health Cafe are
                  provided for educational and informational reading purposes only. They do
                  not constitute medical advice, psychological diagnosis, or professional
                  counselling.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">
                  2. Intellectual Property
                </h2>
                <p>
                  The Couples Health Cafe brand name, logo, original book text, and
                  editorial materials remain the intellectual property of Couples Health
                  Cafe and its respective authors.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">
                  3. External Purchase Links
                </h2>
                <p>
                  Books listed on this platform are purchased through external seller
                  websites. Pricing, shipping, digital delivery, and refund policies are
                  governed by the external seller handling your order.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">4. Contact</h2>
                <p>
                  For permissions or general questions, please visit our{' '}
                  <Link
                    to="/contact"
                    className="font-semibold text-[#780247] underline decoration-[#FDB6E2]"
                  >
                    Contact page
                  </Link>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
