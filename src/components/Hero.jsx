import { motion } from 'framer-motion';
import { CalendarCheck, CalendarClock, ChevronRight, ShieldCheck, Sparkles, Stethoscope, UserRound } from 'lucide-react';
import { clinic, heroImage } from '../data/clinic.js';

const trustItems = [
  { icon: Stethoscope, label: 'Personalised consultation' },
  { icon: ShieldCheck, label: 'Clean, safe environment' },
  { icon: UserRound, label: 'Care that listens first' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-secondary/10"
      />
      <div
        aria-hidden
        className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-primary/10"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-secondary">
            <Sparkles className="h-4 w-4" aria-hidden />
            {clinic.tagline}
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.12] text-navy sm:text-5xl lg:text-[3.4rem]">
            Expert Care. Personal Attention.{' '}
            <span className="text-primary">Better Health.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/85">
            At {clinic.name} ({clinic.nameMr}), every patient is heard first.
            Professional medical consultation, honest guidance and a comfortable
            clinical environment — care built around you.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white shadow-soft transition hover:bg-navy"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden />
              Book an Appointment
            </a>
            <a
              href="#specialities"
              className="inline-flex items-center gap-1 rounded-full border-2 border-primary/20 bg-white px-7 py-3.5 font-semibold text-primary transition hover:border-primary hover:bg-soft"
            >
              Explore Our Services
              <ChevronRight className="h-5 w-5" aria-hidden />
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3" aria-label="Why patients trust us">
            {trustItems.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-navy">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2rem] shadow-lift">
            <img
              src={heroImage}
              alt="Doctor consulting a patient in a modern, comfortable clinic (demo photography)"
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-white p-4 shadow-lift sm:left-8 sm:right-auto sm:min-w-[320px]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <CalendarClock className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-navy">Book in under a minute</p>
                <p className="text-xs text-ink/75">Choose your doctor, date &amp; time below.</p>
              </div>
              <a
                href="#appointment"
                aria-label="Go to the appointment form"
                className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-navy"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </motion.div>

          <span
            aria-hidden
            className="absolute -right-3 -top-4 hidden items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white shadow-lift sm:inline-flex"
          >
            <ShieldCheck className="h-4 w-4 text-secondary" aria-hidden />
            Patient-first care
          </span>
        </motion.div>
      </div>
    </section>
  );
}
