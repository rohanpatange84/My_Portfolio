import { motion } from 'framer-motion';

export function GlowButton({
  children,
  variant = 'primary',
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}) {
  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:shadow-[0_0_34px_rgba(6,182,212,0.55)] border border-white/15',
    secondary:
      'bg-navy-800/80 text-slate-100 border border-blue-500/35 hover:border-cyan-400/60 hover:bg-navy-700/80 shadow-[0_0_20px_rgba(59,130,246,0.14)]',
    ghost:
      'bg-transparent text-slate-200 border border-slate-700 hover:border-purple-400/60 hover:bg-purple-500/10',
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        className={baseClasses}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={disabled ? undefined : { y: -2, scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </motion.button>
  );
}
