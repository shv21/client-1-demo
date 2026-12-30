import SectionHeading from '../components/SectionHeading.jsx';
import AppointmentForm from '../components/AppointmentForm.jsx';

export default function Appointment({ selectedDoctorId }) {
  return (
    <section
      id="appointment"
      className="relative overflow-hidden bg-gradient-to-b from-soft to-white py-20 lg:py-28"
      aria-labelledby="appointment-heading"
    >
      <div
        aria-hidden
        className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-secondary/10"
      />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Book Appointment"
          id="appointment-heading"
              title="Schedule Your Visit"
          subtitle="Fill in your details and choose a doctor, date and time that suits you. We will confirm your appointment directly."
        />
        <AppointmentForm selectedDoctorId={selectedDoctorId} />
      </div>
    </section>
  );
}
