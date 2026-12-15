import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Download } from 'lucide-react';
import { buttonMotion, staggerItem } from '../animations/motionVariants';

export default function BookCard({ book }) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full flex-col rounded-2xl glass-panel border border-[#FDB6E2]/60 overflow-hidden card-elevated"
    >
      {/* Visual Focus: Book Cover */}
      <Link
        to={`/books/${book.id}`}
        className="relative block overflow-hidden bg-gradient-to-b from-[#FDF4FD] to-[#FCE4F5] p-4 sm:p-5"
        aria-label={`Read description for ${book.title}`}
      >
        <div className="relative mx-auto aspect-[3/4] w-[78%] overflow-hidden rounded-xl shadow-lg shadow-[#780247]/15 ring-1 ring-[#780247]/10 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <img
            src={book.coverImage}
            alt={`Cover artwork for ${book.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          {book.isSampleEntry && (
            <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#780247] backdrop-blur-sm shadow-sm">
              Sample
            </span>
          )}
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-semibold text-[#780247] border border-[#FDB6E2]/60 shadow-sm">
          {book.category}
        </span>
      </Link>

      {/* Book Info */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h3 className="text-lg font-bold leading-snug text-[#301024] group-hover:text-[#780247] transition-colors">
            <Link to={`/books/${book.id}`}>{book.title}</Link>
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#654558] line-clamp-3">
            {book.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <motion.div {...buttonMotion}>
            <Link
              to={`/books/${book.id}`}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white/70 border border-[#FDB6E2] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#780247] hover:bg-white transition-colors backdrop-blur-md"
            >
              <BookOpen className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
              <span>Read Description</span>
            </Link>
          </motion.div>

          <motion.div {...buttonMotion}>
            <Link
              to={`/books/${book.id}?checkout=1`}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#780247]/20 hover:shadow-md transition-shadow"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Book</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
