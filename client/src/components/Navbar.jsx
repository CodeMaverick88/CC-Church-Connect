import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"

const links = [
  { label: "Home", to: "/" },
  { label: "Find a Church", to: "/find-a-church" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [entered, setEntered] = useState(false)
  const lastScrollY = useRef(0)
  const location = useLocation()

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 80)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollingDown = currentScrollY > lastScrollY.current

      setScrolled(currentScrollY > 16)
      setHidden(currentScrollY > 120 && scrollingDown)

      if (currentScrollY <= 24) setHidden(false)
      lastScrollY.current = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-5 py-5 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] sm:px-8 lg:px-16 ${
        entered && !hidden
          ? "translate-y-0 opacity-100"
          : hidden
            ? "-translate-y-full opacity-0"
            : "-translate-y-3 opacity-0"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-3 text-white backdrop-blur-md transition-[background-color,border-color,box-shadow,transform] duration-500 ease-out ${
          scrolled || open
            ? "border-white/20 bg-slate-950/65 shadow-2xl backdrop-blur-xl"
            : "border-white/15 bg-slate-950/20"
        } ${open ? "scale-[1.005]" : "scale-100"}`}
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="group flex items-center gap-3"
          aria-label="CC Church Connect home"
        >
          <span className="grid size-12 place-items-center rounded-full border-2 border-amber-400 text-amber-300 shadow-[0_0_22px_rgba(251,191,36,.4)] transition duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-[-4deg] group-hover:shadow-[0_0_35px_rgba(251,191,36,.85)]">
            <span className="text-2xl font-black leading-none tracking-[-0.12em]">
              CC
            </span>
          </span>

          <span className="leading-none">
            <span className="block font-sans text-xl font-extrabold tracking-tight transition-colors duration-300 group-hover:text-white sm:text-2xl">
              Church<span className="text-amber-400">Connect</span>
            </span>

            <span className="mt-1 block text-[10px] tracking-[0.18em] text-white/70">
              CONNECT · GROW · SERVE
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link, index) => (
            <Link
              key={link.label}
              to={link.to}
              style={{ transitionDelay: `${index * 35}ms` }}
              className={`group relative py-2 text-sm font-semibold transition-[color,transform] duration-300 hover:-translate-y-0.5 hover:text-amber-300 ${
                isActive(link.to) ? "text-amber-300" : "text-white/90"
              }`}
            >
              {link.label}

              <span
                className={`absolute -bottom-1 left-0 h-0.5 origin-left rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,.9)] transition-[width,transform,opacity] duration-400 ease-out ${
                  isActive(link.to)
                    ? "w-full scale-x-100 opacity-100"
                    : "w-0 scale-x-75 opacity-0 group-hover:w-full group-hover:scale-x-100 group-hover:opacity-100"
                }`}
              />
            </Link>
          ))}

          <Link
            to="/get-started"
            className="rounded-full bg-amber-400 px-7 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(251,191,36,.3)] transition-[background-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_0_35px_rgba(251,191,36,.75)] active:translate-y-0"
          >
            Get Started
          </Link>

          <Link
            to="/admin"
            className="rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 text-sm font-bold text-white transition-[background-color,border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-amber-300/60 hover:bg-white/15 hover:text-amber-200"
          >
            Admin
          </Link>
        </div>

        <button
          type="button"
          className="relative grid size-10 place-items-center rounded-xl p-2 text-white transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white/10 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span
            className={`absolute transition-[transform,opacity] duration-300 ${
              open ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          >
            <Menu size={24} />
          </span>
          <span
            className={`absolute transition-[transform,opacity] duration-300 ${
              open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
            }`}
          >
            <X size={24} />
          </span>
        </button>
      </nav>

      <div
        className={`mx-auto grid max-w-7xl transition-[grid-template-rows,opacity,margin-top] duration-450 ease-[cubic-bezier(.22,1,.36,1)] lg:hidden ${
          open ? "mt-2 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-slate-950/95 p-4 text-white shadow-2xl backdrop-blur-xl">
            {links.map((link, index) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${index * 45}ms` : "0ms" }}
                className={`rounded-xl px-4 py-3 font-medium transition-[background-color,color,transform,opacity] duration-400 hover:translate-x-1 hover:bg-white/10 hover:text-amber-300 ${
                  open ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
                } ${isActive(link.to) ? "text-amber-300" : ""}`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/get-started"
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${links.length * 45}ms` : "0ms" }}
              className={`mt-2 rounded-xl bg-amber-400 px-4 py-3 text-center font-bold text-slate-950 transition-[background-color,box-shadow,transform,opacity] duration-400 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-[0_0_22px_rgba(251,191,36,.45)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              Get Started
            </Link>

            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              style={{
                transitionDelay: open ? `${(links.length + 1) * 45}ms` : "0ms",
              }}
              className={`rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-center font-bold text-white transition-[background-color,border-color,transform,opacity] duration-400 hover:-translate-y-0.5 hover:border-amber-300/50 hover:bg-white/10 hover:text-amber-200 ${
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
