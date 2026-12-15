import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { books } from '../data/books';
import BookCard from './BookCard';
import {
  buttonMotion,
  sectionReveal,
  staggerContainer,
} from '../animations/motionVariants';

export default function FeaturedBooks() {
  const featuredBooks = books.filter((book) => book.featured);

  return (
    <section className="py-20 sm:py-24 bg-[#FDF4FD] editorial-mesh">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
              Featured Collection
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
              Explore Our Featured Books
            </h2>
            <p className="text-base text-[#654558]">
              Discover sample editions from the Couples Health Cafe catalog. Open any
              title to read its complete overview or visit its external seller page once
              published.
            </p>
          </div>

          <motion.div {...buttonMotion} className="shrink-0">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#FDB6E2] px-6 py-3 text-sm font-semibold text-[#780247] shadow-sm hover:bg-[#FCE8F7] transition-colors"
            >
              <span>View All Books</span>
              <ArrowRight className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
