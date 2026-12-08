import { motion } from 'framer-motion';
import {
  Check,
  ExternalLink,
  Eye,
  Github,
  Layers3,
} from 'lucide-react';
import { useState } from 'react';
import { projectsData } from '../../data/projectsData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotionPref();

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Real-World Full Stack & Java Engineering"
          subtitle="Applications demonstrating container-isolated execution, JDBC relational transactions, and real-time WebSocket communication."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Project Image */}
              <div className="relative h-52 overflow-hidden border-b border-slate-800/80 bg-navy-950">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-navy-950/85 px-3 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-md">
                  <Layers3 className="h-3 w-3" />
                  {project.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.shortDescription}
                  </p>

                  {/* Feature highlights */}
                  <ul className="mt-4 space-y-1.5">
                    {project.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-navy-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-navy-900 px-3.5 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-blue-400/70 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-purple-500/40 bg-purple-500/15 px-3.5 py-2.5 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/25"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Features
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
