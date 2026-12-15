import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import SEO from '../components/SEO';
import BookCard from '../components/BookCard';
import FinalCTA from '../components/FinalCTA';
import { BOOK_CATEGORIES, getBooks } from '../data/booksStore';
import {
  EASE_LUXURY,
  pageTransition,
  staggerContainer,
} from '../animations/motionVariants';

export default function BooksGallery() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const books = useMemo(() => getBooks(), []);

  const categories = useMemo(() => {
    const bookCats = Array.from(new Set(books.map((b) => b.category)));
    const ordered = BOOK_CATEGORIES.filter((c) => c === 'All' || bookCats.includes(c));
    const extras = bookCats.filter((c) => !ordered.includes(c));
    return [...ordered, ...extras];
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.shortDescription.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedCategory !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title="Books Gallery"
        path="/books"
        description="Explore the Couples Health Cafe books collection—browse by category, read full book descriptions, and visit official external seller links."
      />

      {/* Gallery Hero */}
      <section className="relative overflow-hidden bg-[#FDF4FD] editorial-mesh pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div
          className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-[#FDB6E2]/45 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#780247]">
            <BookOpen className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
            <span>Couples Health Cafe Library</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#301024]">
            Our Books Collection
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#654558]">
            Browse our curated catalog for couples and women. Select any book to read its
            full overview or proceed to its independent external seller link once live.
          </p>
        </div>
      </section>

      {/* Search & Category Controls + Grid */}
      <section className="py-12 sm:py-16 bg-white min-h-[60vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Controls Bar */}
          <div className="rounded-3xl bg-[#FDF4FD]/85 border border-[#FDB6E2]/70 p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#780247]/60"
                  aria-hidden="true"
                />
                <label htmlFor="book-search" className="sr-only">
                  Search books by title, topic, or description
                </label>
                <input
                  id="book-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search books by title, topic, or keyword..."
                  className="w-full rounded-full bg-white border border-[#FDB6E2] pl-11 pr-10 py-3 text-sm text-[#301024] placeholder:text-[#654558]/60 focus:border-[#E90078] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#654558] hover:text-[#780247]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 text-xs sm:text-sm text-[#654558]">
                <span>
                  Showing <strong className="text-[#780247]">{filteredBooks.length}</strong>{' '}
                  {filteredBooks.length === 1 ? 'book' : 'books'}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#FDB6E2] px-3.5 py-1.5 text-xs font-semibold text-[#780247] hover:bg-[#FCE6F7] transition-colors"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear filters</span>
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label="Filter books by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#780247] to-[#E90078] text-white shadow-sm'
                        : 'bg-white border border-[#FDB6E2]/80 text-[#301024] hover:border-[#E90078]/50 hover:text-[#780247]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Book Grid or Empty State */}
          <AnimatePresence mode="wait">
            {filteredBooks.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${searchQuery}`}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_LUXURY } }}
                className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty-books"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl bg-[#FDF4FD] border border-[#FDB6E2]/70 p-12 text-center space-y-4"
              >
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-[#FDB6E2] text-[#E90078]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#301024]">
                  No matching books found
                </h2>
                <p className="mx-auto max-w-md text-sm text-[#654558]">
                  Try adjusting your search keywords or selecting a different category to
                  explore the rest of our collection.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 rounded-full bg-[#780247] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#520031] transition-colors"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <FinalCTA />
    </motion.div>
  );
}
