import { motion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  Database,
  GraduationCap,
  MapPin,
  Server,
  UserCheck,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { SectionHeading } from '../common/SectionHeading';

const FOCUS_CARDS = [
  {
    icon: Server,
    title: 'Backend Engineering',
    desc: 'Structured REST APIs, Spring Boot microservices, and object-oriented Java architecture.',
    color: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
  },
  {
    icon: Database,
    title: 'Database Management',
    desc: 'Relational schema design in MySQL & PostgreSQL alongside document modeling in MongoDB.',
    color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    icon: Code2,
    title: 'Full Stack Delivery',
    desc: 'Connecting Spring / Node backends with responsive, accessible React.js user interfaces.',
    color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
  },
];

export function AboutSection() {
  const { personal } = portfolioConfig;

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Reliable Java Backends & Modern Web Experiences"
          subtitle="Focused on clean object-oriented architecture, database integrity, and practical full stack problem solving."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Profile Image Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="glass-card glass-card-hover relative mx-auto max-w-sm overflow-hidden rounded-3xl p-6">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-slate-700/70 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950">
                {personal.profileImage ? (
                  <img
                    src={personal.profileImage}
                    alt={`${personal.name} portrait`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="relative mb-5 flex h-28 w-28 items-center justify-center rounded-full border-2 border-cyan-400/50 bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-cyan-500/30 shadow-[0_0_40px_rgba(59,130,246,0.28)]">
                      <span className="font-mono text-3xl font-extrabold text-white">
                        {personal.initials}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-200">
                      Profile Photo Placeholder
                    </p>
                    <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-slate-400">
                      Add your portrait in{' '}
                      <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300">
                        src/config/portfolioConfig.js
                      </code>
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-800 bg-navy-950/75 p-3">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Location</span>
                  </div>
                  <p className="mt-1 font-semibold text-slate-100">
                    {personal.location}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-navy-950/75 p-3">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <GraduationCap className="h-3.5 w-3.5 text-purple-400" />
                    <span>Graduation</span>
                  </div>
                  <p className="mt-1 font-semibold text-slate-100">
                    {personal.graduationYear}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Focus Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <UserCheck className="h-3.5 w-3.5" />
                  Open to Software &amp; Java Full Stack Roles
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  {personal.professionalFocus}
                </span>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {personal.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FOCUS_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="glass-card glass-card-hover rounded-2xl p-5"
                  >
                    <div
                      className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{card.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
