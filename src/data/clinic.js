/**
 * Central content configuration.
 * Replace placeholder values (address, phone, hours, photos, services,
 * testimonials) with the clinic's confirmed details before launch.
 */

export const clinic = {
  name: 'Sharada Speciality Clinic',
  nameMr: 'शारदा स्पेशालिटी क्लिनिक',
  tagline: 'Your Health, Our Priority',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+910000000000',
  mobileDisplay: '+91 XXXXX XXXXX',
  email: 'care@sharadaclinic.in',
  address: 'Clinic address to be confirmed — will be published here before launch.',
  hours: [
    { days: 'Monday – Saturday', time: 'Timings to be confirmed' },
    { days: 'Sunday', time: 'To be confirmed' },
  ],
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Specialities', href: '#specialities' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Contact', href: '#contact' },
];

/* Doctor photographs are intentionally NOT shown: no stock photo is used for
   the named doctors. Replace `photo` with the real clinic-supplied photo. */
export const doctors = [
  {
    id: 'dr-prashant-patole',
    name: 'Dr. Prashant B. Patole',
    initials: 'PP',
    qualifications: ['BAMS', 'FIAR', 'PGDEMS'],
    role: 'Medical Consultant',
    profile:
      'Known for a calm, patient-first consultation style — taking time to listen, explain the course of care in simple terms, and follow up personally with every patient.',
    focus: ['Personalised consultation', 'Lifestyle-guided care plans', 'Ongoing follow-up'],
    photo: null,
  },
  {
    id: 'dr-rani-patole',
    name: 'Dr. Rani P. Patole',
    initials: 'RP',
    qualifications: ['BHMS', 'CCMP'],
    role: 'Medical Consultant',
    profile:
      'Provides attentive, individualised care with clear explanation at every step, so patients understand their treatment and feel comfortable throughout their visits.',
    focus: ['Individualised treatment approach', 'Clear, jargon-free guidance', 'Comfortable consultation experience'],
    photo: null,
  },
];

/* DEMONSTRATION services — replace with the clinic's confirmed services. */
export const services = [
  {
    id: 'general-consultation',
    icon: 'Stethoscope',
    title: 'General Consultation',
    description:
      'A complete, unhurried consultation to understand your concern, review your history and agree on the right next steps.',
    details:
      'Your doctor listens first — symptoms, lifestyle, medical history and current medication — before recommending care. You leave with a clear plan, not just a prescription. (Demo content — to be replaced with confirmed services.)',
  },
  {
    id: 'ayurvedic-care',
    icon: 'Leaf',
    title: 'Ayurvedic Care Consultation',
    description:
      'Root-cause oriented consultation drawing on classical Ayurvedic principles, tailored to your constitution and routine.',
    details:
      'Discussion covers diet, daily routine, sleep and stress alongside your presenting concern, with practical lifestyle guidance you can actually follow. (Demo content — to be replaced with confirmed services.)',
  },
  {
    id: 'homoeopathic-care',
    icon: 'Droplets',
    title: 'Homoeopathic Care Consultation',
    description:
      'Individualised homoeopathic assessment that considers the whole person — physical symptoms, temperament and lifestyle.',
    details:
      'A detailed case-taking session helps your doctor understand patterns behind recurring complaints and plan a gentle, personalised course of care. (Demo content — to be replaced with confirmed services.)',
  },
  {
    id: 'preventive-guidance',
    icon: 'ShieldCheck',
    title: 'Preventive Health Guidance',
    description:
      'Practical guidance on routine checks, vaccinations awareness and early signs to watch for — prevention before problems grow.',
    details:
      'We help you stay ahead of health concerns with scheduled reviews, health-history tracking and reminders for routine screening appropriate to your age. (Demo content — to be replaced with confirmed services.)',
  },
  {
    id: 'lifestyle-wellness',
    icon: 'HeartPulse',
    title: 'Lifestyle & Wellness Guidance',
    description:
      'Sustainable, realistic guidance on diet, activity, sleep and stress — small changes that compound into better health.',
    details:
      'No fad plans. Your consultation builds a routine around your work, family and food preferences, with follow-up to keep you on track. (Demo content — to be replaced with confirmed services.)',
  },
  {
    id: 'follow-up-care',
    icon: 'CalendarCheck',
    title: 'Follow-up & Ongoing Care',
    description:
      'Structured follow-ups so progress is reviewed, doses adjusted if needed, and no concern is left unattended.',
    details:
      'Follow-up visits track what changed since your last consultation, address new questions and refine your care plan over time. (Demo content — to be replaced with confirmed services.)',
  },
];

/* Demo facility photography — replace with authentic clinic photographs. */
export const facilityGallery = [
  {
    id: 'reception',
    title: 'Reception Area',
    caption: 'A welcoming reception where appointments and queries are handled promptly.',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1400&auto=format&fit=crop',
    alt: 'Modern clinic reception area (demo photography)',
  },
  {
    id: 'consultation',
    title: 'Consultation Room',
    caption: 'A private, comfortable room for unhurried one-to-one consultations.',
    image:
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=1400&auto=format&fit=crop',
    alt: 'Doctor consulting a patient in a modern consultation room (demo photography)',
  },
  {
    id: 'waiting',
    title: 'Waiting Area',
    caption: 'A calm, clean waiting space for patients and their families.',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop',
    alt: 'Bright, clean clinic corridor and waiting area (demo photography)',
  },
  {
    id: 'interior',
    title: 'Clinic Interior',
    caption: 'Bright, hygienic interiors designed for patient comfort and safety.',
    image:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1400&auto=format&fit=crop',
    alt: 'Clean modern clinic interior corridor (demo photography)',
  },
];

export const heroImage =
  'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?q=80&w=1400&h=1050&fit=crop&crop=faces&auto=format';

export const aboutImage =
  'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1400&auto=format&fit=crop';

/* SAMPLE testimonials for demonstration only — replace with verified reviews. */
export const testimonials = [
  {
    id: 1,
    name: 'Sample Patient A',
    detail: 'Sample testimonial — demonstration only',
    text: 'The doctor listened patiently, explained everything clearly and never seemed rushed. I felt genuinely cared for from start to finish.',
  },
  {
    id: 2,
    name: 'Sample Patient B',
    detail: 'Sample testimonial — demonstration only',
    text: 'Clean clinic, courteous staff and a consultation that focused on me as a person, not just symptoms. I would happily recommend this clinic.',
  },
  {
    id: 3,
    name: 'Sample Patient C',
    detail: 'Sample testimonial — demonstration only',
    text: 'Follow-ups were prompt and my progress was tracked at every visit. That personal attention makes a real difference.',
  },
];

export const timeSlots = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
];
