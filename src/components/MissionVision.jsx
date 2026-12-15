import { motion } from 'framer-motion';
import { Compass, Eye, Heart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  sectionReveal,
  staggerContainer,
  staggerItem,
} from '../animations/motionVariants';

const cardIcons = {
  mission: Compass,
  vision: Eye,
  values: Heart,
};

const cardThemes = {
  plum: 'bg-gradient-to-br from-[#780247] to-[#520031] text-white border-[#780247]',
  pink: 'bg-gradient-to-br from-white to-[#FDF4FD] text-[#301024] border-[#FDB6E2]/80',
  blush: 'bg-gradient-to-br from-[#FDF4FD] to-[#FCE4F5] text-[#301024] border-[#FDB6E2]/80',
};

export default function MissionVision() {
  const { missionVisionValues } = siteConfig;

  return (
    <section className="relative py-20 sm:py-24 bg-[#FDF4FD] editorial-mesh">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="mx-auto max-w-2xl text-center space-y-3"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
            {missionVisionValues.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
            {missionVisionValues.title}
          </h2>
          <p className="text-sm sm:text-base text-[#654558]">
            {missionVisionValues.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {missionVisionValues.cards.map((card) => {
            const Icon = cardIcons[card.id] || Heart;
            const isPlum = card.accent === 'plum';

            return (
              <motion.div
                key={card.id}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`rounded-2xl border p-6 sm:p-7 card-elevated flex flex-col justify-between backdrop-blur-md ${
                  isPlum
                    ? 'bg-[#780247]/80 border-[#FDB6E2]/30 text-white'
                    : 'glass-panel text-[#301024]'
                }`}
              >
                <div>
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                      isPlum
                        ? 'bg-white/15 text-[#FDB6E2]'
                        : 'bg-gradient-to-br from-[#780247] to-[#E90078] text-white shadow-sm'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <h3
                    className={`mt-4 text-lg sm:text-xl font-bold ${
                      isPlum ? 'text-white' : 'text-[#301024]'
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      isPlum ? 'text-white/85' : 'text-[#654558]'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                <div
                  className={`mt-6 h-1 w-12 rounded-full ${
                    isPlum
                      ? 'bg-gradient-to-r from-[#FDB6E2] to-[#E90078]'
                      : 'bg-gradient-to-r from-[#780247] to-[#E90078]'
                  }`}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
