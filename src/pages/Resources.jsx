import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Search, X } from 'lucide-react';
import SEO from '../components/SEO';
import ResourceCard from '../components/ResourceCard';
import Newsletter from '../components/Newsletter';
import { RESOURCE_CATEGORIES, resources } from '../data/resources';
import {
  EASE_LUXURY,
  pageTransition,
  staggerContainer,
} from '../animations/motionVariants';

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const used = Array.from(new Set(resources.map((r) => r.category)));
    const ordered = RESOURCE_CATEGORIES.filter((c) => c === 'All' || used.includes(c));
    const extras = used.filter((c) => !ordered.includes(c));
    return [...ordered, ...extras];
  }, []);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resources.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const hasFilters = searchQuery.trim().length > 0 || selectedCategory !== 'All';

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
        title="Educational Resources"
        path="/resources"
        description="Read educational articles, relationship reflections, and personal-growth insights from Couples Health Cafe."
      />

      {/* Resources Hero */}
      <section className="relative overflow-hidden bg-[#FDF4FD] editorial-mesh pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#780247]">
            <FileText className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
            <span>Insights & Reading Guides</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#301024]">
            Educational Resources
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#654558]">
            Articles and thoughtful reading reflections crafted for couples and women.
            Sample articles below are structured in{' '}
            <code className="text-[#780247] text-sm">src/data/resources.js</code> for easy
            expansion.
          </p>
        </div>
      </section>

      {/* Search, Filter & Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl bg-[#FDF4FD]/85 border border-[#FDB6E2]/70 p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#780247]/60"
                  aria-hidden="true"
                />
                <label htmlFor="resource-search" className="sr-only">
                  Search educational articles
                </label>
                <input
                  id="resource-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles by title or topic..."
                  className="w-full rounded-full bg-white border border-[#FDB6E2] pl-11 pr-10 py-3 text-sm text-[#301024] placeholder:text-[#654558]/60 focus:border-[#E90078] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear article search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#654558] hover:text-[#780247]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 text-xs sm:text-sm text-[#654558]">
                <span>
                  Showing <strong className="text-[#780247]">{filteredArticles.length}</strong>{' '}
                  {filteredArticles.length === 1 ? 'article' : 'articles'}
                </span>
                {hasFilters && (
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

            <div
              role="group"
              aria-label="Filter articles by category"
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

          <AnimatePresence mode="wait">
            {filteredArticles.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${searchQuery}`}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_LUXURY } }}
                className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredArticles.map((article) => (
                  <ResourceCard key={article.id} article={article} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty-articles"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl bg-[#FDF4FD] border border-[#FDB6E2]/70 p-12 text-center space-y-4"
              >
                <h2 className="text-2xl font-bold text-[#301024]">No articles found</h2>
                <p className="mx-auto max-w-md text-sm text-[#654558]">
                  No articles matched your current search or category filter.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 rounded-full bg-[#780247] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Reset filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Newsletter />
    </motion.div>
  );
}
