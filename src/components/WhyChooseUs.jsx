import { motion } from 'framer-motion';
import { BookMarked, Feather, GraduationCap, Sun, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  sectionReveal,
  staggerContainer,
  staggerItem,
} from '../animations/motionVariants';

const iconMap = {
  GraduationCap,
  Feather,
  Users,
  BookMarked,
  Sun,
};

export default function WhyChooseUs() {
  const { whyChooseUs } = siteConfig;

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="mx-auto max-w-2xl text-center space-y-3"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
            {whyChooseUs.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
            {whyChooseUs.title}
          </h2>
          <p className="text-base text-[#654558]">{whyChooseUs.subtitle}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChooseUs.propositions.map((prop, index) => {
            const Icon = iconMap[prop.icon] || Sun;
            return (
              <motion.div
                key={prop.id}
                variants={staggerItem}
                className="rounded-3xl bg-[#FDF4FD]/75 border border-[#FDB6E2]/65 p-7 card-elevated flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-[#FDB6E2] text-[#E90078] shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-[var(--font-display)] text-2xl font-bold text-[#780247]/20">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#301024]">
                    {prop.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#654558]">
                    {prop.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
