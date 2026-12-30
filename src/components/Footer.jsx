import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react';
import { clinic, navLinks, services } from '../data/clinic.js';
import { Logo } from './Navbar.jsx';

const socials = [
  { label: 'Facebook (placeholder)', icon: Facebook, href: '#contact' },
  { label: 'Instagram (placeholder)', icon: Instagram, href: '#contact' },
  { label: 'Twitter / X (placeholder)', icon: Twitter, href: '#contact' },
  { label: 'YouTube (placeholder)', icon: Youtube, href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
            {clinic.name} offers professional, patient-centred medical
            consultation in a comfortable clinical environment — expert care
            with personal attention.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-secondary"
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer quick links">
          <h3 className="font-heading text-base font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-white/75 transition hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#appointment" className="text-white/75 transition hover:text-white">
                Book Appointment
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <h3 className="font-heading text-base font-semibold">Our Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#specialities" className="text-white/75 transition hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-heading text-base font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3.5 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-secondary" aria-hidden />
              <span>{clinic.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-[18px] w-[18px] shrink-0 text-secondary" aria-hidden />
              <a href={clinic.phoneHref} className="transition hover:text-white">
                {clinic.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-[18px] w-[18px] shrink-0 text-secondary" aria-hidden />
              <a href={`mailto:${clinic.email}`} className="transition hover:text-white">
                {clinic.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-secondary" aria-hidden />
              <span>
                {clinic.hours.map((h) => `${h.days}: ${h.time}`).join(' · ')}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-white/60 sm:px-6 sm:flex-row sm:text-left lg:px-8">
          <p>
            © {new Date().getFullYear()} {clinic.name} ({clinic.nameMr}). All
            rights reserved.
          </p>
          <p>Website demonstration — content to be confirmed with the clinic before launch.</p>
        </div>
      </div>
    </footer>
  );
}
