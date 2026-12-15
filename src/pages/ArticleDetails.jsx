import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Calendar, User } from 'lucide-react';
import SEO from '../components/SEO';
import ResourceCard from '../components/ResourceCard';
import { resources } from '../data/resources';
import { pageTransition, staggerContainer } from '../animations/motionVariants';

export default function ArticleDetails() {
  const { id } = useParams();
  const article = resources.find((item) => item.id === id);

  if (!article) {
    return (
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="pt-36 pb-24 px-4 text-center"
      >
        <SEO title="Article Not Found" path={`/resources/${id || ''}`} />
        <div className="mx-auto max-w-lg rounded-3xl bg-white border border-[#FDB6E2] p-10 card-elevated space-y-4">
          <h1 className="text-3xl font-bold text-[#301024]">Article Not Found</h1>
          <p className="text-sm text-[#654558]">
            The educational article you requested could not be found.
          </p>
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 rounded-full bg-[#780247] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Resources</span>
          </Link>
        </div>
      </motion.div>
    );
  }

  const relatedArticles = resources
    .filter((item) => item.id !== article.id)
    .slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title={article.title}
        path={`/resources/${article.id}`}
        description={article.excerpt}
        type="article"
        schema={articleSchema}
      />

      <article className="pt-28 pb-16 sm:pt-32 sm:pb-24 bg-[#FDF4FD] editorial-mesh">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 text-xs sm:text-sm font-semibold text-[#780247] hover:bg-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
              <span>Back to Resources</span>
            </Link>
          </div>

          <div className="rounded-[2.25rem] bg-white border border-[#FDB6E2]/70 overflow-hidden card-elevated">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#FDF4FD]">
              <img
                src={article.coverImage}
                alt={`Editorial header illustration for ${article.title}`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 lg:p-12 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#654558]">
                <span className="rounded-full bg-[#FDF4FD] border border-[#FDB6E2] px-3.5 py-1 font-semibold text-[#780247]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
                  {article.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
                  {article.author}
                </span>
                {article.readTime && <span>• {article.readTime}</span>}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-[#301024]">
                {article.title}
              </h1>

              <p className="text-base sm:text-lg font-medium leading-relaxed text-[#780247]/90 border-l-4 border-[#E90078] pl-4">
                {article.excerpt}
              </p>

              <div className="space-y-5 pt-2 text-base leading-relaxed text-[#301024]/90">
                {article.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-[#FDF4FD] border border-[#FDB6E2]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs leading-relaxed text-[#654558] max-w-xl">
                  Educational note: Couples Health Cafe publishes reflective reading
                  resources for couples and women and does not provide medical care or
                  clinical counselling.
                </p>
                <Link
                  to="/books"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-5 py-2.5 text-xs font-semibold text-white shadow-sm"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Explore Our Books</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#301024]">
              Related Reading
            </h2>
            <Link
              to="/resources"
              className="text-sm font-semibold text-[#780247] hover:text-[#E90078] transition-colors"
            >
              All Articles →
            </Link>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {relatedArticles.map((item) => (
              <ResourceCard key={item.id} article={item} />
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
