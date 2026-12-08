import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { SectionHeading } from '../common/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
          subtitle="Structured Computer Engineering coursework focused on Java, databases, and full stack software development."
        />

        <div className="space-y-6">
          {portfolioConfig.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-400" />

              <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/35 bg-blue-500/15 text-cyan-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                        {edu.location}
                      </span>
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-500/35 bg-purple-500/15 px-4 py-1.5 font-mono text-xs font-semibold text-purple-200">
                  <Calendar className="h-3.5 w-3.5" />
                  {edu.status}
                </span>
              </div>

              <div className="mt-6">
                <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
                  Core Engineering Focus
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {edu.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="rounded-xl border border-slate-800/90 bg-navy-950/75 px-4 py-3 text-sm text-slate-200"
                    >
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
