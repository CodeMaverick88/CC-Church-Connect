import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

const contacts = [
  {
    label: "WhatsApp",
    value: "0701641896",
    description: "Send a message directly on WhatsApp.",
    href: "https://wa.me/254701641896",
    icon: MessageCircle,
    className: "bg-[#1f8f55] text-white",
    action: "Message us",
  },
  {
    label: "Email",
    value: "meisonramsay@gmail.com",
    description: "Send an email for questions or feedback.",
    href: "mailto:meisonramsay@gmail.com",
    icon: Mail,
    className: "bg-[#0b1b45] text-white",
    action: "Send an email",
  },
  {
    label: "Instagram",
    value: "@its__ramsay",
    description: "Follow the journey behind CC Church Connect.",
    href: "https://instagram.com/its__ramsay",
    icon: Camera,
    className: "bg-gradient-to-br from-[#7c3aed] via-[#db2777] to-[#f59e0b] text-white",
    action: "Follow along",
  },
]

function Reveal({ children, className = "", delay = 0, direction = "up" }) {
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
      { threshold: 0.1, rootMargin: "0px 0px -55px 0px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const offset = {
    up: "translate-y-10",
    left: "-translate-x-10",
    right: "translate-x-10",
    scale: "scale-90",
  }[direction]

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-[opacity,transform,filter] duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100 blur-0"
          : `${offset} opacity-0 blur-md`
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default function Contact() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-[#0b1b45]">
      <section className="relative isolate overflow-hidden bg-[#071529] px-5 pb-20 pt-28 text-white sm:px-8 lg:px-16 lg:pb-28">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(5,18,38,.98) 0%, rgba(5,18,38,.83) 48%, rgba(5,18,38,.48) 100%), url("/hands lifted 1.jpg")',
          }}
        />
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-1/3 size-96 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal direction="left">
            {/* <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/65 transition duration-300 hover:-translate-x-1 hover:text-amber-300">
              <ArrowLeft size={16} />
              Back to home
            </Link> */}
          </Reveal>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
            <Reveal direction="left" delay={120}>
              <p className="inline-flex items-center gap-2 border-b-2 border-amber-400 pb-2 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
                <Sparkles size={14} /> Let&apos;s connect
              </p>

              <h1 className="mt-6 max-w-3xl font-sans text-5xl font-black leading-[1.04] sm:text-7xl">
                We&apos;d love to <span className="block text-amber-400">hear from you.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
                Whether you have a question, an idea, or simply want to connect, reach out through any of the channels below.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="https://wa.me/254701641896" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950 shadow-[0_8px_28px_rgba(251,191,36,.2)] transition duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_12px_34px_rgba(251,191,36,.55)]">
                  Start a conversation <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <Link to="/find-a-church" className="group inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950">
                  Find a Church <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" delay={260}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-7 shadow-2xl backdrop-blur-md sm:p-9">
                <div className="absolute -right-14 -top-14 size-40 rounded-full bg-amber-400/20 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="grid size-14 place-items-center rounded-2xl bg-amber-400 text-slate-950 shadow-[0_0_28px_rgba(251,191,36,.4)] transition duration-500 hover:rotate-[-8deg] hover:scale-105">
                      <span className="text-2xl font-black tracking-[-0.12em]">CC</span>
                    </div>
                    <div>
                      <p className="font-sans text-2xl font-black">CC Church Connect</p>
                      <p className="mt-1 text-sm text-white/55">Connect · Grow · Serve</p>
                    </div>
                  </div>

                  <div className="mt-9 border-l-2 border-amber-400 pl-5">
                    <p className="text-xl font-semibold leading-8 text-white">Every meaningful connection begins with a simple hello.</p>
                    <p className="mt-3 text-sm text-amber-300">We&apos;re ready to listen.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute right-0 top-0 size-96 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal direction="left">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-600">Choose a channel</p>
                <h2 className="mt-4 font-sans text-4xl font-black sm:text-5xl">Reach out your way.</h2>
                <p className="mt-4 leading-7 text-slate-600">Every contact option below is ready to use. Select a card to start a conversation or follow along online.</p>
              </div>
              <Link to="/about" className="group inline-flex w-fit items-center gap-2 font-semibold text-amber-600 transition duration-300 hover:translate-x-1 hover:text-amber-700">Learn more about us <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {contacts.map(({ label, value, description, href, icon: Icon, className, action }, index) => (
              <Reveal key={label} delay={index * 120} direction="scale">
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group relative block h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-3 hover:border-amber-300 hover:shadow-[0_20px_45px_rgba(245,158,11,.2)]"
                >
                  <div className="absolute -right-10 -top-10 size-28 rounded-full bg-amber-400/10 blur-2xl transition duration-500 group-hover:scale-150" />
                  <div className="relative">
                    <div className={`grid size-14 place-items-center rounded-2xl ${className} shadow-lg transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-105`}><Icon size={26} /></div>
                    <div className="mt-7 flex items-start justify-between gap-4">
                      <div><h3 className="font-sans text-2xl font-bold">{label}</h3><p className="mt-2 break-words font-semibold text-slate-700">{value}</p></div>
                      <ArrowUpRight className="shrink-0 text-amber-500 transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>
                    <p className="mt-4 leading-7 text-slate-500">{description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-600">{action} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-amber-400 px-5 py-16 text-slate-950 sm:px-8 lg:px-16">
        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-white/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-slate-800">Direct contact</p>
            <h2 className="mt-3 font-sans text-4xl font-black">Meison Njonjo</h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-800">The developer behind CC Church Connect. Based in Nairobi, Kenya, and passionate about using technology to strengthen connection, faith, and community.</p>
          </Reveal>

          <Reveal direction="right" delay={140}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="tel:0701641896" className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-1  hover:shadow-[0_8px_25px_rgba(11,27,69,.35)]"><Phone size={18} />Call Me</a>
              <a href="mailto:meisonramsay@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0b1b45] px-6 py-3 font-bold text-[#0b1b45] transition duration-300 hover:-translate-y-1  hover:text-white"><Mail size={18} />Email Me</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-5 py-16 text-center sm:px-8 lg:px-16 lg:py-24">
        <Reveal direction="scale" className="mx-auto max-w-3xl">
          <p className="font-serif text-3xl italic leading-10 text-[#0b1b45] sm:text-4xl">“Let all that you do be done in love.”</p>
          <p className="mt-4 font-bold text-amber-600">1 Corinthians 16:14</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/" className="inline-flex items-center gap-2 rounded-xl  px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-slate-950"><ArrowLeft size={18} />Back Home</Link>
            <Link to="/get-started" className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-7 py-3 font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-amber-300"><ArrowRight size={18} />Get Started</Link>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
