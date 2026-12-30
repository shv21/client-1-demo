import { motion } from 'framer-motion';
import { Armchair, HeartHandshake, Stethoscope, UserRoundCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';

const features = [
  {
    icon: Stethoscope,
    title: 'Experienced Medical Professionals',
    text: 'Qualified doctors who review your history carefully and base every recommendation on sound medical judgement.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Centred Approach',
    text: 'You are heard first. Explanations are simple and honest, and your comfort guides every decision we make together.',
  },
  {
    icon: UserRoundCheck,
    title: 'Personalized Consultation',
    text: 'No one-size-fits-all prescriptions — your care plan reflects your body, routine and preferences.',
  },
  {
    icon: Armchair,
    title: 'Comfortable Environment',
    text: 'A clean, calm and welcoming clinic where patients and families feel relaxed and well cared for.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-navy py-20 lg:py-28" aria-labelledby="why-choose-us-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          id="why-choose-us-heading"
          eyebrow="Why Choose Us"
          title="Why Patients Trust Sharada Speciality Clinic"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-[1.5rem] bg-white/[0.06] p-7 ring-1 ring-white/10 transition hover:bg-white/[0.1]"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/20 text-secondary">
                <Icon className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
