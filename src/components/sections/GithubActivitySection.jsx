import { motion } from 'framer-motion';
import {
  Activity,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Github,
  Users,
} from 'lucide-react';
import { useGithubProfile } from '../../hooks/useGithubProfile';
import { SectionHeading } from '../common/SectionHeading';

export function GithubActivitySection() {
  const { loading, isLive, profile, repos } = useGithubProfile();

  return (
    <section id="github" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="GitHub Activity"
          title="Open-Source Code & Repositories"
          subtitle="Live snapshot of public repositories, Java exercises, and full stack projects hosted on GitHub."
        />

        {/* GitHub Profile Summary Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card mb-8 flex flex-col justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4 sm:items-center">
            <img
              src={profile.avatar_url}
              alt={`${profile.login} GitHub avatar`}
              className="h-16 w-16 rounded-2xl border border-blue-500/40 bg-navy-900 object-cover"
              loading="lazy"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl font-bold text-white">
                  @{profile.login}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                    isLive
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                      : 'border-blue-500/35 bg-blue-500/10 text-blue-300'
                  }`}
                >
                  <Activity className="h-3 w-3" />
                  {loading ? 'Syncing...' : isLive ? 'Live GitHub Data' : 'Verified Snapshot'}
                </span>
              </div>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-400 sm:text-sm">
                {profile.bio}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {profile.public_repos !== null && (
              <div className="rounded-2xl border border-slate-800 bg-navy-950/80 px-4 py-2.5 text-center">
                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                  <FolderGit2 className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Public Repos</span>
                </div>
                <p className="mt-0.5 font-mono text-lg font-bold text-white">
                  {profile.public_repos}
                </p>
              </div>
            )}

            {profile.followers !== null && (
              <div className="rounded-2xl border border-slate-800 bg-navy-950/80 px-4 py-2.5 text-center">
                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                  <Users className="h-3.5 w-3.5 text-purple-400" />
                  <span>Followers</span>
                </div>
                <p className="mt-0.5 font-mono text-lg font-bold text-white">
                  {profile.followers}
                </p>
              </div>
            )}

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110"
            >
              <Github className="h-4 w-4" />
              View GitHub Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {repos.slice(0, 6).map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-cyan-300">
                    <GitBranch className="h-4 w-4 shrink-0" />
                    <span className="truncate font-mono text-sm font-bold text-white group-hover:text-cyan-300">
                      {repo.name}
                    </span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-cyan-300" />
                </div>
                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {repo.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  {repo.language || 'Code'}
                </span>
                {repo.homepage && (
                  <span className="text-cyan-400">Live App Available</span>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
