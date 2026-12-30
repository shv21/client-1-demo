import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { services } from '../data/clinic.js';

export default function Services() {
  return (
    <section id="specialities" className="bg-white py-20 lg:py-28" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Specialities & Services"
          id="services-heading"
              title="Care for Every Stage of Health"
          subtitle="Tap “Learn More” on any card to see what the consultation involves."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl rounded-2xl bg-amber-50 px-5 py-3.5 text-center text-xs leading-relaxed text-amber-900">
          Demonstration content: the services above illustrate the website's
          layout and will be replaced with {`Sharada Speciality Clinic's`} confirmed
          services before the site goes live.
        </p>
      </div>
    </section>
  );
}
