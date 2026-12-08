import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Coffee,
  Database,
  Download,
  FileCode2,
  FolderGit2,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { GlowButton } from '../common/GlowButton';
import { Hero3DCanvas } from './Hero3DCanvas';

const FLOATING_TECH = [
  {
    label: 'Java',
    icon: Coffee,
    color: 'text-orange-300 border-orange-400/40 bg-orange-500/10',
    pos: '-top-3 left-4 sm:left-6',
    delay: 0,
  },
  {
    label: 'Spring Boot',
    icon: Layers,
    color: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10',
    pos: 'top-8 -right-2 sm:-right-4',
    delay: 0.4,
  },
  {
    label: 'React',
    icon: Sparkles,
    color: 'text-cyan-300 border-cyan-400/40 bg-cyan-500/10',
    pos: 'bottom-16 -left-3 sm:-left-5',
    delay: 0.8,
  },
  {
    label: 'MySQL',
    icon: Database,
    color: 'text-blue-300 border-blue-400/40 bg-blue-500/10',
    pos: '-bottom-3 right-10',
    delay: 1.2,
  },
  {
    label: 'JavaScript',
    icon: FileCode2,
    color: 'text-amber-300 border-amber-400/40 bg-amber-500/10',
    pos: 'top-1/2 -right-4 sm:-right-6',
    delay: 1.6,
  },
];

export function HeroSection() {
  const { personal, resume } = portfolioConfig;
  const prefersReducedMotion = useReducedMotionPref();
  const roles = personal.animatedRoles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(roles[0]);
      return undefined;
    }

    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && typedText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1750);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const step = isDeleting ? 45 : 80;
      timeout = setTimeout(() => {
        const nextLen = typedText.length + (isDeleting ? -1 : 1);
        setTypedText(currentRole.slice(0, nextLen));
      }, step);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, roles, prefersReducedMotion]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Animated gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animated-gradient-bg"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-500/30 bg-navy-900/80 px-4 py-1.5 text-xs font-medium text-slate-300 shadow-lg shadow-blue-500/10">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>{personal.educationSummary} • {personal.graduationYear}</span>
            <span className="text-slate-600">|</span>
            <span className="inline-flex items-center gap-1 text-cyan-300">
              <MapPin className="h-3.5 w-3.5" />
              {personal.location}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient">{personal.name}</span>
          </h1>

          <div className="mt-4 flex min-h-[2.75rem] items-center gap-2 font-mono text-xl font-semibold text-cyan-300 sm:text-2xl lg:text-3xl">
            <Terminal className="h-5 w-5 shrink-0 text-purple-400 sm:h-6 sm:w-6" />
            <span>{typedText}</span>
            {!prefersReducedMotion && (
              <span
                aria-hidden="true"
                className="inline-block h-7 w-0.5 animate-pulse bg-cyan-400"
              />
            )}
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {personal.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <GlowButton
              variant="primary"
              onClick={() => scrollToSection('projects')}
            >
              <FolderGit2 className="h-4 w-4" />
              Explore My Projects
              <ArrowDownRight className="h-4 w-4" />
            </GlowButton>

            <GlowButton
              variant="secondary"
              href={resume.pdfPath}
              download={resume.fileName}
              title={
                resume.isPlaceholder
                  ? 'Downloads placeholder PDF (replace public/resume/Rohan_Patange_Resume.pdf)'
                  : 'Download Resume PDF'
              }
            >
              <Download className="h-4 w-4 text-cyan-400" />
              Download Resume
            </GlowButton>

            <GlowButton
              variant="ghost"
              onClick={() => scrollToSection('contact')}
            >
              <Mail className="h-4 w-4 text-purple-400" />
              Contact Me
            </GlowButton>
          </div>

          {/* Core Focus Chips */}
          <div className="mt-10 flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="font-mono uppercase tracking-wider text-slate-500">
              Primary Stack:
            </span>
            {['Core & Adv Java', 'Spring Boot', 'Hibernate / JPA', 'React.js', 'MySQL / PostgreSQL'].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-lg border border-slate-800 bg-navy-900/75 px-3 py-1 font-mono text-slate-300"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Right column: 3D Visual + Code Card + Floating Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex w-full max-w-md flex-col items-center justify-center rounded-3xl border border-blue-500/25 bg-navy-900/60 p-6 shadow-[0_0_70px_rgba(59,130,246,0.16)] backdrop-blur-xl sm:p-8">
            <Hero3DCanvas />

            {/* Stylized Developer Snippet Card */}
            <div className="mt-2 w-full rounded-2xl border border-slate-800/90 bg-navy-950/90 p-4 font-mono text-xs shadow-inner">
              <div className="mb-2.5 flex items-center justify-between border-b border-slate-800/80 pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[11px] text-slate-400">DeveloperProfile.java</span>
              </div>
              <pre className="overflow-x-auto leading-relaxed text-slate-300">
                <code>
                  <span className="text-purple-400">@RestController</span>
                  {'\n'}
                  <span className="text-blue-400">public class</span>{' '}
                  <span className="text-cyan-300">RohanPatange</span> {'{'}
                  {'\n  '}String focus ={' '}
                  <span className="text-emerald-300">&quot;Java Full Stack&quot;</span>;
                  {'\n  '}String stack ={' '}
                  <span className="text-emerald-300">&quot;Spring Boot + React&quot;</span>;
                  {'\n'}
                  {'}'}
                </code>
              </pre>
            </div>

            {/* Floating Technology Badges */}
            {FLOATING_TECH.map((tech) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.label}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -8, 0] }
                  }
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: tech.delay,
                  }}
                  className={`absolute ${tech.pos} flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold backdrop-blur-md shadow-lg ${tech.color}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tech.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
