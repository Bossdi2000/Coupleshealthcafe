import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { pageTransition } from '../animations/motionVariants';

export default function PrivacyPolicy() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title="Privacy Policy"
        path="/privacy-policy"
        description="Privacy Policy for Couples Health Cafe website, newsletter, and external bookstore links."
      />

      <section className="pt-32 pb-20 bg-[#FDF4FD] editorial-mesh">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-white border border-[#FDB6E2]/70 p-7 sm:p-12 card-elevated space-y-6">
            <div className="space-y-2 border-b border-[#FDB6E2]/50 pb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">
                Legal Information
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#301024]">
                Privacy Policy
              </h1>
              <p className="text-xs text-[#654558]">
                Template policy — customize with Couples Health Cafe’s finalized legal
                contact details before public launch.
              </p>
            </div>

            <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#654558]">
              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">1. Information We Collect</h2>
                <p>
                  When active email services or contact forms are configured, Couples Health
                  Cafe only collects information you voluntarily submit, such as your name,
                  email address, and inquiry details.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">
                  2. How Information Is Used
                </h2>
                <p>
                  Submitted details are used solely to respond to your inquiries or send
                  book and educational article updates you explicitly opted in to receive.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">
                  3. External Book Seller Websites
                </h2>
                <p>
                Clicking “Download Book” opens an in-site checkout flow (demo in the current build). If/when real payment providers (e.g. Paystack/OPay) are integrated, their processing is governed by their policies and your implementation; Couples Health Cafe should not store full payment card details on this website.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold text-[#301024]">4. Questions</h2>
                <p>
                  If you have questions about this policy, please reach out via our{' '}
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
