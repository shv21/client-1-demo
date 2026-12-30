import SectionHeading from '../components/SectionHeading.jsx';
import TestimonialSlider from '../components/TestimonialSlider.jsx';

export default function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Patient Stories"
          id="testimonials-heading"
              title="What Patients Say"
          subtitle="Sample testimonials shown for demonstration — verified patient reviews will replace these before launch."
        />
        <TestimonialSlider />
      </div>
    </section>
  );
}
