import {
  ArrowUpRight,
  Globe,
  Link as LinkIcon,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

const discoverLinks = [
  { label: "Find a Church", to: "/find-a-church" },
  { label: "Church Events", to: "/events" },
  { label: "Live Streaming", to: "/live" },
  { label: "Give & Support", to: "/giving" },
]

const companyLinks = [
  { label: "About Us", to: "/about" },
  { label: "Features", to: "/#features" },
  { label: "Contact", to: "/contact" },
]

const socialLinks = [
  { label: "Website", Icon: Globe, href: "#contact" },
  { label: "Community", Icon: MessageCircle, href: "#contact" },
  { label: "Send a message", Icon: Send, href: "mailto:meisonramsay@gmail.com" },
  { label: "Share", Icon: LinkIcon, href: "#contact" },
]

function FooterReveal({ children, className = "", delay = 0, direction = "up" }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const offset = {
    up: "translate-y-12",
    left: "-translate-x-10",
    right: "translate-x-10",
    scale: "scale-90",
  }[direction]

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-[opacity,transform,filter] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100 blur-0"
          : `${offset} opacity-0 blur-md`
      } ${className}`}
    >
      {children}
    </div>
  )
}

function FooterColumn({ title, links, delay }) {
  return (
    <FooterReveal delay={delay} direction="up">
      <div>
        <h3 className="inline-flex items-center gap-2 border-b-2 border-amber-400 pb-2 font-sans text-lg font-bold text-amber-300">
          {title}
          <span className="h-1 w-1 rounded-full bg-amber-400" />
        </h3>

        <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="group flex w-fit items-center gap-1 transition-[color,transform] duration-300 hover:translate-x-1 hover:text-amber-300"
            >
              <span>{link.label}</span>
              <ArrowUpRight
                size={13}
                className="-translate-x-1 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
              />
            </Link>
          ))}
        </div>
      </div>
    </FooterReveal>
  )
}

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden bg-[#071529] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 bottom-0 size-96 rounded-full bg-amber-400/10 blur-[110px]" />
        <div className="absolute -right-20 top-0 size-80 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />
        <div className="absolute left-1/2 top-0 h-64 w-px -translate-x-1/2 bg-gradient-to-b from-amber-400/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl">
        <FooterReveal direction="scale">
          <div className="mb-14 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_80px_rgba(2,6,23,.28)] backdrop-blur-sm sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
                Stay connected
              </p>
              <h2 className="mt-3 max-w-2xl font-sans text-2xl font-black leading-tight sm:text-3xl">
                Find your place. Grow with your community.
              </h2>
            </div>

            <Link
              to="/find-a-church"
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-bold text-slate-950 shadow-[0_0_28px_rgba(251,191,36,.22)] transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_0_35px_rgba(251,191,36,.65)]"
            >
              Explore churches
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </FooterReveal>

        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-10">
          <FooterReveal direction="left">
            <div>
              <Link
                to="/"
                className="group inline-flex items-center gap-3 transition-transform duration-500 hover:-translate-y-1"
              >
                <span className="grid size-12 place-items-center rounded-full border-2 border-amber-400 text-lg font-black tracking-[-0.12em] text-amber-300 shadow-[0_0_24px_rgba(251,191,36,.35)] transition duration-500 group-hover:rotate-[-8deg] group-hover:shadow-[0_0_36px_rgba(251,191,36,.8)]">
                  CC
                </span>
                <span className="font-sans text-3xl font-black tracking-tight text-white">
                  Church<span className="text-amber-400">Connect</span>
                </span>
              </Link>

              <p className="mt-6 max-w-sm leading-7 text-white/65">
                Connecting people to churches, faith, and a community that helps everyone grow.
              </p>

              <div className="mt-7 flex gap-3">
                {socialLinks.map(({ label, Icon, href }, index) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    style={{ transitionDelay: `${index * 55}ms` }}
                    className="group rounded-full border border-white/15 p-2.5 text-white/75 transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950 hover:shadow-[0_0_18px_rgba(251,191,36,.6)]"
                  >
                    <Icon size={17} className="transition-transform duration-300 group-hover:rotate-[-8deg]" />
                  </a>
                ))}
              </div>
            </div>
          </FooterReveal>

          <FooterColumn title="Discover" links={discoverLinks} delay={120} />
          <FooterColumn title="Company" links={companyLinks} delay={220} />

          <FooterReveal delay={320} direction="right">
            <div>
              <h3 className="inline-flex items-center gap-2 border-b-2 border-amber-400 pb-2 font-sans text-lg font-bold text-amber-300">
                Contact
                <span className="h-1 w-1 rounded-full bg-amber-400" />
              </h3>

              <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
                <a href="tel:0701641896" className="w-fit transition duration-300 hover:translate-x-1 hover:text-amber-300">
                  0701641896
                </a>
                <p>Meison Njonjo</p>
                <a href="mailto:meisonramsay@gmail.com" className="flex w-fit items-center gap-2 transition duration-300 hover:translate-x-1 hover:text-amber-300">
                  <Mail size={16} className="text-amber-400" />
                  <span>meisonramsay@gmail.com</span>
                </a>
                <p>Nairobi, Kenya</p>
              </div>
            </div>
          </FooterReveal>
        </div>

        <FooterReveal delay={180}>
          <div className="flex flex-col justify-between gap-3 pt-7 text-sm text-white/50 sm:flex-row">
            <p>© 2026 CC Church Connect. All rights reserved.</p>
            <p>
              Developed by{" "}
              <span className="font-semibold text-amber-300">Meison Mugwe Njonjo</span>
            </p>
          </div>
        </FooterReveal>

        <div className="mt-8 h-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        </div>
      </div>
    </footer>
  )
}
