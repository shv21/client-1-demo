import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  ChevronDown,
  Droplets,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';

const icons = {
  Stethoscope,
  Leaf,
  Droplets,
  ShieldCheck,
  HeartPulse,
  CalendarCheck,
};

export default function ServiceCard({ service, index }) {
  const [open, setOpen] = useState(false);
  const Icon = icons[service.icon] ?? Stethoscope;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="flex h-full flex-col rounded-[1.5rem] bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white">
        <Icon className="h-7 w-7" aria-hidden />
      </span>
      <h3 className="mt-5 font-heading text-xl font-semibold text-navy">{service.title}</h3>
      <p className="mt-2.5 flex-1 leading-relaxed text-ink/85">{service.description}</p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.p
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden text-sm leading-relaxed text-ink/80"
          >
            <span className="block pt-3">{service.details}</span>
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-5 inline-flex items-center gap-1.5 self-start font-semibold text-primary transition hover:text-navy"
      >
        {open ? 'Show Less' : 'Learn More'}
        <ChevronDown
          className={`h-[18px] w-[18px] transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
    </motion.article>
  );
}
