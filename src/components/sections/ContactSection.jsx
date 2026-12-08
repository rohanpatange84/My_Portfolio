import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { GlowButton } from '../common/GlowButton';
import { SectionHeading } from '../common/SectionHeading';

export function ContactSection() {
  const { personal, links, contactService } = portfolioConfig;

  const isServiceConfigured = Boolean(
    contactService.formspreeEndpoint || contactService.web3FormsAccessKey
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isServiceConfigured) {
      setStatus({
        type: 'unconfigured',
        message:
          'Contact form submission requires configuring a Formspree endpoint or Web3Forms access key in src/config/portfolioConfig.js. No message was sent.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      let response;

      if (contactService.formspreeEndpoint) {
        response = await fetch(contactService.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        });
      } else {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: contactService.web3FormsAccessKey,
            ...formData,
          }),
        });
      }

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been delivered successfully.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send message right now. Please verify your endpoint configuration or reach out via email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${links.email}?subject=${encodeURIComponent(
    formData.subject || `Portfolio Inquiry for ${personal.name}`
  )}&body=${encodeURIComponent(
    formData.message
      ? `Hi ${personal.name},\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
      : `Hi ${personal.name},`
  )}`;

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Me"
          title="Let's Connect"
          subtitle="Open to Java Full Stack Developer roles, backend engineering opportunities, and technical collaborations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reach out through GitHub, LinkedIn, or email. All editable links
                are managed centrally in{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                  src/config/portfolioConfig.js
                </code>
                .
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-navy-950/75 p-4 transition hover:border-blue-500/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/15 text-blue-300">
                    <Github className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">GitHub</p>
                    <p className="truncate text-sm font-semibold text-white">
                      github.com/{links.githubUsername}
                    </p>
                  </div>
                </a>

                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-navy-950/75 p-4 transition hover:border-purple-500/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/35 bg-purple-500/15 text-purple-300">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">
                      LinkedIn{' '}
                      {links.isLinkedinPlaceholder && (
                        <span className="text-amber-300">(Placeholder)</span>
                      )}
                    </p>
                    <p className="truncate text-sm font-semibold text-white">
                      {links.linkedin}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${links.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-navy-950/75 p-4 transition hover:border-cyan-500/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/15 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">
                      Email{' '}
                      {links.isEmailPlaceholder && (
                        <span className="text-amber-300">(Placeholder)</span>
                      )}
                    </p>
                    <p className="truncate text-sm font-semibold text-white">
                      {links.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-navy-950/75 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/70 text-cyan-300">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-white">
                      {personal.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card space-y-5 rounded-3xl p-6 sm:p-8"
            >
              {!isServiceConfigured && (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <span>
                    Form delivery service is awaiting configuration in{' '}
                    <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono">
                      portfolioConfig.contactService
                    </code>{' '}
                    (Formspree or Web3Forms). Until configured, submissions will
                    not simulate a fake confirmation.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role inquiry, project collaboration, etc."
                  className="w-full rounded-xl border border-slate-700/80 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-navy-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-2xl border p-4 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : status.type === 'unconfigured'
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div className="space-y-2">
                    <p>{status.message}</p>
                    {status.type === 'unconfigured' && !links.isEmailPlaceholder && (
                      <a
                        href={mailtoHref}
                        className="inline-block font-semibold text-cyan-300 underline"
                      >
                        Open in default email client instead
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <GlowButton
                  type="submit"
                  variant="primary"
                  disabled={submitting}
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </GlowButton>

                {!links.isEmailPlaceholder && (
                  <a
                    href={mailtoHref}
                    className="text-xs font-medium text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline"
                  >
                    Or send via email client
                  </a>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
