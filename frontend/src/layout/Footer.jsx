import { NavLink } from 'react-router-dom'
import { tripLogo } from '../assets/images'

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Tour Packages', path: '/tour-packages' },
  { label: 'Services', path: '/services' },
  { label: 'Contact Us', path: '/contact' },
]

const destinations = ['Bali, Indonesia', 'Dubai, UAE', 'Kerala, India', 'Singapore', 'Himachal Pradesh']

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/', Icon: FacebookIcon },
  { label: 'X', href: 'https://x.com/', Icon: TwitterIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedInIcon },
]

function FacebookIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 8.3h2.1V5.1c-.4-.1-1.6-.2-3-.2-3 0-5 1.8-5 5.2v2.9H4.8v3.6h3.3V24h4v-7.4h3.3l.5-3.6h-3.8v-2.5c0-1 .3-2.2 1.9-2.2Z" />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.2 1.7-2.2-.8.5-1.7.8-2.6 1A4 4 0 0 0 12 8.9c0 .3 0 .6.1.9A11.4 11.4 0 0 1 3.8 5.6a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 3.9 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8.1 8.1 0 0 1 2 19.1a11.4 11.4 0 0 0 6.2 1.8c7.4 0 11.5-6.1 11.5-11.5V9c.8-.6 1.5-1.3 2.3-3.1Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <path strokeLinecap="round" d="M17.5 6.8h.1" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.8 8.9H3.2V21h3.6V8.9ZM5 7.2A2.1 2.1 0 1 0 5 3a2.1 2.1 0 0 0 0 4.2ZM21 14.1c0-3.5-1.9-5.2-4.4-5.2-2 0-3 1.1-3.5 1.9V8.9H9.6V21h3.6v-6c0-1.6.3-3.1 2.2-3.1 1.9 0 1.9 1.8 1.9 3.2V21H21v-6.9Z" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg aria-hidden="true" className="mt-1 h-7 w-7 shrink-0 text-[#f2a900]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" className="mt-1 h-7 w-7 shrink-0 text-[#f2a900]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
      <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L9 10.6a16 16 0 0 0 4.4 4.4l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg aria-hidden="true" className="mt-1 h-7 w-7 shrink-0 text-[#f2a900]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12H4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
    </svg>
  )
}

function Footer() {
  return (
    <footer className="bg-[#071a2f] px-5 py-12 text-[#9db6d4] sm:px-8 sm:py-14 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-454.5">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1.05fr_1.25fr] lg:gap-16 xl:gap-24">
          <section className="max-w-md">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white p-3 shadow-[0_18px_40px_rgba(0,0,0,0.22)] ring-1 ring-white/10">
              <img className="h-full w-full object-contain" src={tripLogo} alt="Trip2Heavens" />
            </div>
            <p className="mt-7 text-sm leading-6 tracking-wide text-[#aec2dc] sm:text-base">
              Your trusted travel partner for unforgettable journeys. We create customized travel experiences across
              India and international destinations.
            </p>
            <div className="mt-7 flex gap-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  className="flex h-13 w-13 items-center justify-center rounded-full bg-[#203149] text-slate-200 shadow-[0_12px_24px_rgba(0,0,0,0.14)] transition duration-200 hover:-translate-y-1 hover:bg-[#2b405d] hover:text-[#f2a900]"
                  href={href}
                  key={label}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white sm:text-[23px]">Quick Links</h2>
            <nav className="mt-7 flex flex-col gap-4 sm:mt-9 sm:gap-5">
              {quickLinks.map((link) => (
                <NavLink
                  className="text-sm leading-none transition duration-200 hover:translate-x-1 hover:text-white sm:text-lg"
                  key={link.path}
                  to={link.path}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white sm:text-[23px]">Popular Destinations</h2>
            <ul className="mt-7 flex flex-col gap-4 sm:mt-9 sm:gap-5">
              {destinations.map((destination) => (
                <li className="text-sm leading-none transition duration-200 hover:translate-x-1 hover:text-white sm:text-lg" key={destination}>
                  {destination}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white sm:text-[23px]">Contact Info</h2>
            <div className="mt-7 flex flex-col gap-5 text-sm leading-6 text-white sm:mt-9 sm:text-lg sm:leading-[1.35]">
              <div className="flex gap-5 rounded-2xl transition">
                <PinIcon />
                <p>2nd Floor, Tomar Arcade, Hazira Gwalior, Madhya Pradesh, India</p>
              </div>
              <div className="flex gap-5">
                <PhoneIcon />
                <p>+91 9244899677 / 8319339116</p>
              </div>
              <div className="flex gap-5">
                <MailIcon />
                <p>info@trip2heavens.com</p>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 sm:mt-14 sm:pt-8">
          <div className="flex flex-col gap-6 text-xs text-slate-500 sm:text-base md:flex-row md:items-center md:justify-between">
            <p>&copy; 2026 TripWithStrangers. All rights reserved.</p>
            <div className="flex gap-8">
              <NavLink className="transition hover:text-slate-300" to="/privacy-policy">
                Privacy Policy
              </NavLink>
              <NavLink className="transition hover:text-slate-300" to="/terms-of-service">
                Terms of Service
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
