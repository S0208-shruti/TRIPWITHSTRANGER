import { NavLink } from 'react-router-dom'
import { bannerImage } from '../../../assets/images'

function Banner() {
  return (
    <section
      className="relative isolate mt-23 flex min-h-105 w-full items-center justify-center overflow-hidden bg-slate-950 px-5 text-center text-white sm:min-h-135 lg:min-h-[calc(100svh-92px)]"
      aria-label="Travel experiences banner"
    >
      <img
        src={bannerImage}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,6,23,0.58),rgba(2,6,23,0.42)_42%,rgba(2,6,23,0.72))]" />

      <div className="relative z-10 mx-auto flex max-w-270 flex-col items-center px-2 pb-22 pt-8 sm:pb-28 lg:pb-32">
        <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-[#ffd166] drop-shadow-[0_2px_8px_rgba(0,0,0,0.50)] sm:text-sm">
          Curated Travel Experiences
        </p>
        <h1 className="max-w-230 bg-[linear-gradient(90deg,#fff7d6,#ffffff_46%,#f5a112)] bg-clip-text font-[Georgia,serif] text-4xl font-bold leading-tight text-transparent drop-shadow-[0_6px_22px_rgba(0,0,0,0.62)] sm:text-6xl lg:text-7xl">
          Make Every Trip Memorable
        </h1>
        <p className="mt-5 max-w-185 font-[Inter,ui-sans-serif,system-ui] text-base font-semibold leading-7 text-[#f8fafc] drop-shadow-[0_3px_12px_rgba(0,0,0,0.50)] sm:text-xl sm:leading-8">
          Plan your perfect getaway with customized tours, exciting destinations,
          and hassle-free travel experiences.
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-4 z-10 mx-auto max-w-295 px-5 sm:bottom-6 sm:px-8 lg:bottom-8">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <NavLink
            to="/tour-packages"
            className="flex min-h-10 w-full max-w-48 items-center justify-center rounded-md bg-[#f5a112] px-4 text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(245,161,18,0.28)] transition duration-300 hover:-translate-y-1 hover:bg-[#ffb21f] sm:min-h-12 sm:max-w-56 sm:text-base"
          >
            Explore Packages
          </NavLink>

          <NavLink
            to="/contact"
            className="flex min-h-10 w-full max-w-44 items-center justify-center rounded-md border-2 border-white/85 bg-black/20 px-4 text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(0,0,0,0.20)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-slate-950 sm:min-h-12 sm:max-w-50 sm:text-base"
          >
            Plan Your Trip
          </NavLink>
        </div>
      </div>
    </section>
  )
}

export default Banner
