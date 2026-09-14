import { Menu, UserRound, X } from "lucide-react"
import { useState } from "react"

const links = [
  ["Home", "#home"],
  ["Find a Church", "/find-a-church"],
  ["About", "#about"],
  ["Features", "#features"],
  ["Pricing", "/pricing"],
  ["Contact", "#contact"],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-5 py-5 sm:px-8 lg:px-16">
      <nav className="mx-auto flex max-w-7xl items-center justify-between text-white">
        <a href="#home" className="group flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-full border-2 border-amber-400 text-xl font-black text-amber-300 shadow-[0_0_25px_rgba(251,191,36,.4)] transition group-hover:shadow-[0_0_35px_rgba(251,191,36,.8)]">
            CC
          </div>

          <div>
            <div className="text-xl font-black sm:text-2xl">
              Church<span className="text-amber-400">Connect</span>
            </div>
            <p className="text-[10px] tracking-[.2em] text-white/70">
              CONNECT · GROW · SERVE
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href], index) => (
            <a
              key={label}
              href={href}
              className="group relative py-2 text-sm font-medium transition hover:text-amber-300"
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-amber-400 shadow-[0_0_12px_#fbbf24] transition-all ${
                  index === 0 ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}

          <a
            href="/login"
            className="flex items-center gap-2 rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-amber-300"
          >
            <UserRound size={18} />
            Login
          </a>

          <a
            href="/get-started"
            className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_0_30px_rgba(251,191,36,.7)]"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 transition hover:bg-white/10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-3 flex max-w-7xl flex-col gap-2 rounded-2xl border border-white/15 bg-slate-950/95 p-4 text-white backdrop-blur-xl lg:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 transition hover:bg-white/10 hover:text-amber-300"
            >
              {label}
            </a>
          ))}

          <a
            href="/get-started"
            className="mt-2 rounded-xl bg-amber-400 px-4 py-3 text-center font-bold text-slate-950"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  )
}