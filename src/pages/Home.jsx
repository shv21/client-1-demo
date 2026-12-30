import { useCallback, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Hero from '../components/Hero.jsx';
import BackToTop from '../components/BackToTop.jsx';
import About from '../sections/About.jsx';
import Doctors from '../sections/Doctors.jsx';
import Services from '../sections/Services.jsx';
import WhyChooseUs from '../sections/WhyChooseUs.jsx';
import Facilities from '../sections/Facilities.jsx';
import Appointment from '../sections/Appointment.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import Contact from '../sections/Contact.jsx';

export default function Home() {
  const [selectedDoctorId, setSelectedDoctorId] = useState('');

  const handleBookDoctor = useCallback((doctor) => {
    setSelectedDoctorId(doctor.id);
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Doctors onBookDoctor={handleBookDoctor} />
        <Services />
        <WhyChooseUs />
        <Facilities />
        <Appointment selectedDoctorId={selectedDoctorId} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
