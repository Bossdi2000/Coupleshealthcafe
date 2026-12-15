import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { staggerItem } from '../animations/motionVariants';

export default function ResourceCard({ article }) {
  return (
    <motion.article
      variants={staggerItem}
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full flex-col rounded-2xl glass-panel border border-[#FDB6E2]/60 card-elevated overflow-hidden"
    >
      <Link
        to={`/resources/${article.id}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#FDF4FD]"
        aria-label={`Read article: ${article.title}`}
      >
        <img
          src={article.coverImage}
          alt={`Editorial illustration for ${article.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-[#780247] border border-[#FDB6E2]/60 shadow-sm">
          {article.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#654558]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
              {article.publishedAt}
            </span>
            {article.readTime && <span>• {article.readTime}</span>}
          </div>

          <h3 className="mt-3 text-xl font-bold leading-snug text-[#301024] group-hover:text-[#780247] transition-colors">
            <Link to={`/resources/${article.id}`}>{article.title}</Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#654558] line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#FDB6E2]/40">
          <Link
            to={`/resources/${article.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#780247] hover:text-[#E90078] transition-colors"
          >
            <span>Read More</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
