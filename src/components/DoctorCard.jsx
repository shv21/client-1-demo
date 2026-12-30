import { motion } from 'framer-motion';
import { BadgeCheck, CalendarCheck, Check, Stethoscope } from 'lucide-react';

export default function DoctorCard({ doctor, onBook }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft transition-shadow hover:shadow-lift"
    >
      {/* Replaceable photo placeholder — no stock photo is presented as the doctor */}
      <div className="relative flex h-56 items-end justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-soft to-secondary/20">
        {doctor.photo ? (
          <img src={doctor.photo} alt={doctor.name} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <>
            <span
              aria-hidden
              className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/50"
            />
            <span
              aria-hidden
              className="flex h-32 w-32 translate-y-8 items-center justify-center rounded-t-full bg-white font-heading text-4xl font-bold text-primary shadow-soft"
            >
              {doctor.initials}
            </span>
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-navy shadow-soft">
              <Stethoscope className="h-3.5 w-3.5 text-secondary" aria-hidden />
              Photo to be replaced
            </span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary">{doctor.role}</p>
        <h3 className="mt-1.5 font-heading text-2xl font-bold text-navy">{doctor.name}</h3>

        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Qualifications">
          {doctor.qualifications.map((q) => (
            <li
              key={q}
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
            >
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
              {q}
            </li>
          ))}
        </ul>

        <p className="mt-4 leading-relaxed text-ink/85">{doctor.profile}</p>

        <ul className="mt-4 space-y-2">
          {doctor.focus.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-ink/85">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onBook(doctor)}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:bg-navy lg:mt-auto"
          aria-label={`Book an appointment with ${doctor.name}`}
        >
          <CalendarCheck className="h-5 w-5" aria-hidden />
          Consult {doctor.name.split(' ')[1] ?? 'Doctor'}
        </button>
      </div>
    </motion.article>
  );
}
