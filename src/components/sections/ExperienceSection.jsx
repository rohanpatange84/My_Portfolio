import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { SectionHeading } from '../common/SectionHeading';

export function ExperienceSection() {
  const { experiences } = portfolioConfig;

  // Renders only when verified experience/internship entries are provided
  if (!Array.isArray(experiences) || experiences.length === 0) {
    return null;
  }

  return (
    <section id="experience" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internships & Practical Experience"
          subtitle="Hands-on engineering contributions and collaborative development experience."
        />

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={`${exp.role}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-500/35 bg-purple-500/15 text-purple-300">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sm font-medium text-cyan-300">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                  {exp.duration && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-blue-400" />
                      {exp.duration}
                    </span>
                  )}
                  {exp.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>

              {Array.isArray(exp.highlights) && exp.highlights.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
