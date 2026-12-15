import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Home } from 'lucide-react';
import SEO from '../components/SEO';
import { buttonMotion, pageTransition } from '../animations/motionVariants';

export default function NotFound() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-36 pb-24 px-4 bg-[#FDF4FD] editorial-mesh min-h-[75vh] flex items-center"
    >
      <SEO title="Page Not Found" path="/404" />

      <div className="mx-auto max-w-xl w-full rounded-[2.25rem] bg-white border border-[#FDB6E2]/70 p-8 sm:p-12 text-center card-elevated space-y-5">
        <p className="font-[var(--font-display)] text-6xl font-bold bg-gradient-to-r from-[#780247] to-[#E90078] bg-clip-text text-transparent">
          404
        </p>
        <h1 className="text-3xl font-bold text-[#301024]">Page Not Found</h1>
        <p className="text-sm sm:text-base text-[#654558]">
          The page you’re looking for may have moved or does not exist. Return home or
          explore our books collection.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <motion.div {...buttonMotion}>
            <Link
              to="/"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-6 py-3 text-sm font-semibold text-white shadow-md"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </motion.div>
          <motion.div {...buttonMotion}>
            <Link
              to="/books"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FDF4FD] border border-[#FDB6E2] px-6 py-3 text-sm font-semibold text-[#780247]"
            >
              <BookOpen className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
              <span>Books Gallery</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
