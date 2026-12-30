import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', id, dark = false }) {
  const centered = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55 }}
      className={`mb-12 ${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      {eyebrow && (
        <span
          className={`inline-block rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-widest ${
            dark ? 'bg-white/10 text-secondary' : 'bg-secondary/10 text-secondary'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        id={id}
        className={`mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-white/75' : 'text-ink/80'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
