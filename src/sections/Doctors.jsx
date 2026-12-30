import SectionHeading from '../components/SectionHeading.jsx';
import DoctorCard from '../components/DoctorCard.jsx';
import { doctors } from '../data/clinic.js';

export default function Doctors({ onBookDoctor }) {
  return (
    <section id="doctors" className="bg-soft py-20 lg:py-28" aria-labelledby="doctors-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Doctors"
          id="doctors-heading"
              title="Meet Your Doctors"
          subtitle="Experienced medical professionals who combine thorough consultation with genuine personal attention. Tap a doctor's button to book with them directly."
        />
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} onBook={onBookDoctor} />
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-ink/60">
          Doctor photographs will be updated here once official clinic photographs are supplied.
        </p>
      </div>
    </section>
  );
}
