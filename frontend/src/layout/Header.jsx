import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { tripLogo } from '../assets/images'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about-us' },
  { label: 'Packages', path: '/tour-packages' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `
    relative rounded-full px-1 py-2 text-[18px] font-semibold tracking-wide transition-all duration-300
    
    ${
      isActive
        ? 'text-[#0f172a] after:w-full'
        : 'text-slate-600 hover:text-[#ff6b35] after:w-0 hover:after:w-full'
    }

    after:absolute after:left-1/2 after:-bottom-1
    after:h-[3px] after:bg-gradient-to-r after:from-[#ff6b35] after:to-[#f2a900]
    after:rounded-full
    after:transition-all after:duration-300 after:-translate-x-1/2
  `

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/45 bg-white/72 shadow-[0_18px_50px_rgba(15,23,42,0.10)] backdrop-blur-2xl backdrop-saturate-150">

      <div className="mx-auto flex h-23 max-w-362.5 items-center justify-between px-6 lg:px-12">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-3"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="rounded-2xl border border-white/70 bg-white/60 p-2 shadow-[0_14px_35px_rgba(255,107,53,0.16)] ring-1 ring-[#ff6b35]/10 transition duration-300 hover:-translate-y-0.5 hover:bg-white/85">
            <img
              src={tripLogo}
              alt="TripWithStranger"
              className="h-16.25 w-auto object-contain transition duration-300 hover:scale-105"
            />
          </div>

          <div className="hidden flex-col lg:flex">
            <h1 className="text-[20px] font-bold tracking-wide text-[#0f172a]">
              TripWithStranger
            </h1>

            <p className="text-[12px] tracking-[0.35em] text-[#ff6b35]">
              EXPLORE THE WORLD
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-12 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={navLinkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* CTA Button */}
          <NavLink
            to="/contact"
            className="hidden rounded-full bg-linear-to-r from-[#ff6b35] to-[#f2a900] px-8 py-4 text-[16px] font-bold text-white shadow-[0_14px_32px_rgba(255,107,53,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(255,107,53,0.38)] lg:flex"
          >
            Plan Your Trip
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/70 bg-white/65 text-slate-700 shadow-[0_10px_25px_rgba(15,23,42,0.10)] transition-all duration-300 hover:bg-white lg:hidden"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-white/60 bg-white/82 px-6 py-6 shadow-[0_20px_45px_rgba(15,23,42,0.12)] backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-3">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `
                  rounded-2xl px-5 py-4 text-[18px] font-semibold transition-all duration-300
                  
                  ${
                    isActive
                      ? 'bg-[#ff6b35] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }
                `
                }
              >
                {item.label}
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 flex items-center justify-center rounded-full bg-[#ff6b35] px-5 py-4 text-[18px] font-bold text-white transition-all duration-300 hover:bg-[#0f172a]"
            >
              Plan Your Trip
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
