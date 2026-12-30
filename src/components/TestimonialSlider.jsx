import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../data/clinic.js';

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length),
    [],
  );

  useEffect(() => {
    if (paused) return undefined;
    timer.current = setInterval(() => go(1), 5500);
    return () => clearInterval(timer.current);
  }, [paused, go]);

  const current = testimonials[index];

  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-[1.75rem] bg-white p-8 shadow-soft sm:p-12">
        <AnimatePresence mode="wait">
          <motion.figure
            key={current.id}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.35 }}
            className="text-center"
            aria-live="polite"
          >
            <Quote className="mx-auto h-9 w-9 text-secondary" aria-hidden />
            <div className="mt-4 flex justify-center gap-1" aria-label="Rated 5 out of 5 in this sample">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-[18px] w-[18px] fill-amber-400 text-amber-400" aria-hidden />
              ))}
            </div>
            <blockquote className="mt-4 text-lg leading-relaxed text-navy sm:text-xl">
              “{current.text}”
            </blockquote>
            <figcaption className="mt-5">
              <span className="block font-heading font-semibold text-navy">{current.name}</span>
              <span className="mt-1 inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
                {current.detail}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-soft transition hover:bg-primary hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <div className="flex gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? 'w-8 bg-primary' : 'w-2.5 bg-slate-300 hover:bg-primary/60'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-soft transition hover:bg-primary hover:text-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
