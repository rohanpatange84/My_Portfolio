import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Code, Cpu, Layers } from 'lucide-react';
import { useState } from 'react';
import { javaExpertisePillars } from '../../data/skillsData';
import { SectionHeading } from '../common/SectionHeading';

export function JavaExpertiseSection() {
  const [activeId, setActiveId] = useState(javaExpertisePillars[0].id);
  const current =
    javaExpertisePillars.find((p) => p.id === activeId) ||
    javaExpertisePillars[0];

  return (
    <section id="java-expertise" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Java & Advanced Java Expertise"
          title="From OOP Foundations to Spring Boot Microservices"
          subtitle="An interactive breakdown of how I apply Core Java paradigms, database connectivity, ORM, and the Spring ecosystem to build structured applications."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Pillar Selector */}
          <div className="space-y-4 lg:col-span-5">
            {javaExpertisePillars.map((pillar) => {
              const isSelected = pillar.id === current.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-cyan-400/60 bg-gradient-to-br from-blue-600/15 via-purple-600/15 to-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.18)]'
                      : 'border-slate-800 bg-navy-900/60 hover:border-slate-700 hover:bg-navy-900/90'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      PILLAR {pillar.step}
                    </span>
                    {isSelected && (
                      <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                        Active
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {pillar.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Detail & Code Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="glass-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/35 bg-purple-500/15 text-purple-300">
                      {current.step === '01' ? (
                        <Cpu className="h-5 w-5" />
                      ) : current.step === '02' ? (
                        <Layers className="h-5 w-5" />
                      ) : (
                        <Code className="h-5 w-5" />
                      )}
                    </span>
                    <div>
                      <span className="font-mono text-xs text-cyan-400">
                        Architecture Layer {current.step}
                      </span>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {current.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {current.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {current.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Code Snippet Window */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-navy-950/95">
                  <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                    <span className="font-mono text-xs text-slate-400">
                      {current.fileLabel}
                    </span>
                    <span className="font-mono text-[11px] text-purple-300">
                      Java
                    </span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-cyan-100">
                    <code>{current.codeSnippet}</code>
                  </pre>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
