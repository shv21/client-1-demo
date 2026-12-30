import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { facilityGallery } from '../data/clinic.js';

export default function Facilities() {
  const [selected, setSelected] = useState(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected, close]);

  return (
    <section id="facilities" className="bg-soft py-20 lg:py-28" aria-labelledby="facilities-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Clinic Facilities"
          id="facilities-heading"
              title="A Modern, Comfortable Clinic"
          subtitle="Take a look inside — click any photo to view it larger."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facilityGallery.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-[1.5rem] text-left shadow-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
              aria-label={`View larger photo of ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-[3/4]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent p-5 pt-14">
                <span className="flex items-center justify-between">
                  <span className="font-heading text-lg font-semibold text-white">{item.title}</span>
                  <Expand className="h-[18px] w-[18px] text-white/80" aria-hidden />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-white/80">{item.caption}</span>
              </span>
            </motion.button>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-ink/60">
          Demo photography shown for illustration — will be replaced with authentic
          photographs of Sharada Speciality Clinic.
        </p>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/90 p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} — enlarged view`}
          >
            <motion.figure
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[1.5rem] bg-white shadow-lift"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.image} alt={selected.alt} className="max-h-[72vh] w-full object-cover" />
              <figcaption className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-heading text-lg font-semibold text-navy">{selected.title}</p>
                  <p className="mt-1 text-sm text-ink/80">{selected.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close enlarged view"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-soft text-navy transition hover:bg-primary hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
