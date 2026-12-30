import { motion } from 'framer-motion';
import { Armchair, ClipboardList, HeartHandshake, Stethoscope } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { aboutImage, clinic } from '../data/clinic.js';

const points = [
  {
    icon: Stethoscope,
    title: 'Professional Medical Consultation',
    text: 'Unhurried, thorough consultations where your medical history and concerns are reviewed properly before any treatment is advised.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Attention',
    text: 'Care plans shaped around your body, routine and preferences — and explained in simple, honest language.',
  },
  {
    icon: Armchair,
    title: 'Comfortable Clinical Environment',
    text: 'A clean, calm clinic space where you and your family feel at ease from the moment you walk in.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src={aboutImage}
                alt="Doctor talking with a patient at a modern clinic (demo photography)"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl bg-navy px-5 py-4 text-white shadow-lift sm:right-8">
              <ClipboardList className="h-7 w-7 text-secondary" aria-hidden />
              <div>
                <p className="font-heading text-sm font-semibold">Patient-first, always</p>
                <p className="text-xs text-white/75">Listening before prescribing</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SectionHeading
              align="left"
              eyebrow="About Us"
              id="about-heading"
              title="Committed to Your Health and Well-being"
            />
            <div className="-mt-6 space-y-5 text-base leading-relaxed text-ink/85">
              <p>
                <strong className="text-navy">{clinic.name}</strong> ({clinic.nameMr}) was
                founded on a simple belief: good medicine begins with listening.
                Every consultation here is personal — we take time to understand
                your concern, your history and your lifestyle before recommending
                the right course of care.
              </p>
              <p>
                Our approach is patient-focused at every step: clear explanations,
                honest guidance, respectful follow-up and a comfortable clinical
                environment for you and your family.
              </p>
            </div>

            <ul className="mt-8 space-y-5">
              {points.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-navy">{title}</h3>
                    <p className="mt-1 leading-relaxed text-ink/80">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
