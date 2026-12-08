import { motion } from 'framer-motion';
import {
  Coffee,
  Database,
  Layout,
  ServerCog,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { skillCategories } from '../../data/skillsData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SectionHeading } from '../common/SectionHeading';

const CATEGORY_ICONS = {
  'core-java': Coffee,
  'advanced-java': ServerCog,
  database: Database,
  frontend: Layout,
  tools: Wrench,
};

const ACCENT_MAP = {
  blue: {
    pill: 'border-blue-500/35 bg-blue-500/10 text-blue-300',
    glow: 'hover:border-blue-400/55 hover:shadow-[0_0_24px_rgba(59,130,246,0.2)]',
    bar: 'from-blue-500 to-cyan-400',
  },
  purple: {
    pill: 'border-purple-500/35 bg-purple-500/10 text-purple-300',
    glow: 'hover:border-purple-400/55 hover:shadow-[0_0_24px_rgba(139,92,246,0.2)]',
    bar: 'from-purple-500 to-blue-400',
  },
  cyan: {
    pill: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300',
    glow: 'hover:border-cyan-400/55 hover:shadow-[0_0_24px_rgba(6,182,212,0.2)]',
    bar: 'from-cyan-400 to-blue-500',
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const prefersReducedMotion = useReducedMotionPref();

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Full Stack Technology Matrix"
          subtitle="Organized across Core Java, Advanced Java enterprise frameworks, relational/NoSQL databases, modern frontend engineering, and developer tooling."
        />

        {/* Category Filter Bar */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                : 'border border-slate-800 bg-navy-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            All Categories
          </button>

          {skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Sparkles;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/25'
                    : 'border border-slate-800 bg-navy-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <div className="space-y-8">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Sparkles;
            const styles = ACCENT_MAP[category.accent] || ACCENT_MAP.blue;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="glass-card rounded-3xl p-6 sm:p-8"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${styles.pill}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400 sm:text-sm">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-xs font-medium ${styles.pill}`}
                  >
                    {category.badge} • {category.skills.length} Skills
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.3) }}
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      className={`group relative overflow-hidden rounded-2xl border border-slate-800/90 bg-navy-950/75 p-4 transition-all duration-200 ${styles.glow}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100 group-hover:text-white">
                          {skill.name}
                        </span>
                        <span className="shrink-0 rounded-md bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-400 group-hover:text-cyan-300">
                          {skill.tag}
                        </span>
                      </div>

                      {/* Animated indicator bar without fabricated percentages */}
                      <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-slate-800/90">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.7,
                            delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.3),
                            ease: 'easeOut',
                          }}
                          style={{ transformOrigin: 'left' }}
                          className={`h-full w-full rounded-full bg-gradient-to-r ${styles.bar} opacity-75 group-hover:opacity-100`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
