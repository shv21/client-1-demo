import { motion } from 'framer-motion';
import { CalendarCheck, Clock, Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { clinic, doctors } from '../data/clinic.js';

export default function Contact() {
  return (
    <section id="contact" className="bg-soft py-20 lg:py-28" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          id="contact-heading"
              title="Visit Sharada Speciality Clinic"
          subtitle="Reach out to book a consultation or ask a question — we are happy to help."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="rounded-[1.75rem] bg-white p-8 shadow-soft lg:col-span-2"
          >
            <h3 className="font-heading text-xl font-bold text-navy">{clinic.name}</h3>
            <p className="text-sm text-ink/70">{clinic.nameMr}</p>

            <ul className="mt-6 space-y-5 text-[15px]">
              <li className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink/60">Phone</span>
                  <a href={clinic.phoneHref} className="font-medium text-navy hover:text-primary">
                    {clinic.phoneDisplay}
                  </a>
                  <span className="block text-sm text-ink/75">Mobile: {clinic.mobileDisplay}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink/60">Email</span>
                  <a href={`mailto:${clinic.email}`} className="font-medium text-navy hover:text-primary">
                    {clinic.email}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink/60">Address</span>
                  <span className="text-ink/85">{clinic.address}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink/60">Working Hours</span>
                  {clinic.hours.map((h) => (
                    <span key={h.days} className="block text-ink/85">
                      {h.days}: <span className="font-medium text-navy">{h.time}</span>
                    </span>
                  ))}
                </span>
              </li>
            </ul>

            <div className="mt-7 border-t border-slate-100 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">Our Doctors</p>
              <ul className="mt-3 space-y-2">
                {doctors.map((d) => (
                  <li key={d.id} className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-navy">{d.name}</span>
                    <span className="text-xs text-ink/70">{d.qualifications.join(' · ')}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#appointment"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white transition hover:bg-navy"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden />
                Book an Appointment
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[1.75rem] bg-navy p-8 text-center shadow-soft lg:col-span-3"
            role="img"
            aria-label="Google Maps location will appear here once the clinic address is confirmed"
          >
            <span aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary/20" />
            <span aria-hidden className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-primary/30" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-white shadow-lift">
              <MapPin className="h-8 w-8" aria-hidden />
            </span>
            <h3 className="relative mt-5 font-heading text-xl font-semibold text-white">
              Find Us Here
            </h3>
            <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-white/75">
              A Google Maps view of the clinic will be shown here as soon as the
              clinic's confirmed address is provided.
            </p>
            <a
              href="#appointment"
              className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-secondary hover:text-white"
            >
              <CalendarCheck className="h-[18px] w-[18px]" aria-hidden />
              Book Your Visit Instead
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
