import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, FileBadge2 } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { SectionHeading } from '../common/SectionHeading';

const VERIFIED_TRAINING_TRACKS = [
  {
    title: 'Core Java & Object-Oriented Design',
    focus: 'OOP Pillars, Collections, Multithreading, Exception Handling, Java 8 Streams & Lambdas',
  },
  {
    title: 'Enterprise Java & Spring Ecosystem',
    focus: 'JDBC, Servlets, JSP, Hibernate / JPA, Spring Boot, Spring MVC, Spring Security & REST APIs',
  },
  {
    title: 'Full Stack & Database Engineering',
    focus: 'React.js, HTML5/CSS3/JS, MySQL, PostgreSQL, MongoDB, Git & Postman',
  },
];

export function CertificationsSection() {
  const { certifications } = portfolioConfig;
  const hasCertifications = Array.isArray(certifications) && certifications.length > 0;

  return (
    <section id="certifications" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & Technical Specialization"
          subtitle={
            hasCertifications
              ? 'Verified technical certifications and completed coursework.'
              : 'Dedicated showcase for verified credentials — structured across Java Full Stack engineering tracks and configurable in one file.'
          }
        />

        {hasCertifications ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <motion.div
                key={`${cert.title}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/35 bg-cyan-500/15 text-cyan-300">
                      <Award className="h-5 w-5" />
                    </span>
                    {cert.date && (
                      <span className="font-mono text-xs text-slate-400">
                        {cert.date}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                  {cert.issuer && (
                    <p className="mt-1 text-sm text-cyan-300">{cert.issuer}</p>
                  )}
                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-xs text-slate-400">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 transition hover:text-cyan-300"
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {VERIFIED_TRAINING_TRACKS.map((track, idx) => (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-3xl p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/35 bg-blue-500/15 text-blue-300">
                    <FileBadge2 className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-slate-700 bg-navy-950 px-3 py-1 font-mono text-[11px] text-slate-300">
                    Technical Track
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{track.title}</h3>
                <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-slate-400">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{track.focus}</span>
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {!hasCertifications && (
          <p className="mt-6 text-center font-mono text-xs text-slate-500">
            Certificate entries can be added anytime in{' '}
            <code className="rounded bg-navy-900 px-2 py-0.5 text-cyan-300">
              src/config/portfolioConfig.js
            </code>{' '}
            under <code className="text-slate-300">certifications</code>.
          </p>
        )}
      </div>
    </section>
  );
}
