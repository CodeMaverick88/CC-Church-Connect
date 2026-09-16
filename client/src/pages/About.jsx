import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Church,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

const values = [
  {
    icon: Church,
    title: "Connect to Church",
    text: "Find and discover churches that match your location, interests, and spiritual journey.",
  },
  {
    icon: HeartHandshake,
    title: "Grow in Faith",
    text: "Access worship communities, church services, events, teaching, and meaningful fellowship.",
  },
  {
    icon: Users,
    title: "Build Community",
    text: "Help believers, visitors, church leaders, and families connect through one trusted platform.",
  },
  {
    icon: ShieldCheck,
    title: "Serve with Purpose",
    text: "Make it easier for people to participate, give, serve, and support their church communities.",
  },
]

const steps = [
  ["01", "Search", "Search for a church using its name, location, town, or county."],
  ["02", "Explore", "Open a church profile to learn about its location, pastor, theme, and services."],
  ["03", "Join", "Create an account through Get Started and join your chosen church community."],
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

function ActionLink({ children, to, secondary = false, light = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 rounded-xl px-6 py-3 font-bold transition-[background-color,box-shadow,transform,color,border-color] duration-300 hover:-translate-y-1 ${
        secondary
          ? light
            ? "border border-[#0b1b45]/20 bg-[#0b1b45]/5 text-[#0b1b45] hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
            : "border border-white/30 bg-white/10 text-white hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
          : "bg-amber-400 text-slate-950 shadow-[0_8px_28px_rgba(251,191,36,.22)] hover:bg-amber-300 hover:shadow-[0_12px_34px_rgba(251,191,36,.55)]"
      }`}
    >
      {children}
      <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  )
}

export default function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-[#0b1b45]">
      <section className="relative isolate overflow-hidden bg-[#071529] px-5 pb-20 pt-28 text-white sm:px-8 lg:px-16 lg:pb-28">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(5,18,38,.98) 0%, rgba(5,18,38,.82) 48%, rgba(5,18,38,.45) 100%), url("/church interior 4.jpg")',
          }}
        />
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 size-96 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal direction="left">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/70 transition duration-300 hover:-translate-x-1 hover:text-amber-300">
              <ArrowLeft size={16} />
              Back to home
            </Link>
          </Reveal>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <Reveal direction="left" delay={120}>
              <p className="inline-block border-b-2 border-amber-400 pb-2 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
                About CC Church Connect
              </p>

              <h1 className="mt-6 max-w-4xl font-sans text-4xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
                Connecting People to <span className="text-amber-400">Church.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
                CC Church Connect is a digital platform created to help people discover, connect with, and participate in church communities from one accessible place.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <ActionLink to="/find-a-church">Find a Church</ActionLink>
                <ActionLink to="/get-started" secondary>Get Started</ActionLink>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/65">
                <Link to="/contact" className="transition duration-300 hover:text-amber-300">Have a question?</Link>
                <Link to="/#features" className="transition duration-300 hover:text-amber-300">Explore features</Link>
              </div>
            </Reveal>

            <Reveal direction="right" delay={260}>
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="absolute -right-16 -top-16 size-40 rounded-full bg-amber-400/20 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="grid size-14 place-items-center rounded-2xl bg-amber-400 text-slate-950 shadow-[0_0_28px_rgba(251,191,36,.4)] transition duration-500 hover:rotate-[-8deg] hover:scale-105">
                      <span className="text-2xl font-black tracking-[-0.12em]">CC</span>
                    </div>
                    <div>
                      <p className="font-sans text-2xl font-black">Church Connect</p>
                      <p className="text-sm text-white/60">Connect · Grow · Serve</p>
                    </div>
                  </div>

                  <div className="mt-8 border-l-2 border-amber-400 pl-5">
                    <p className="text-xl font-semibold leading-8 text-white">“How good and pleasant it is when God&apos;s people live together in unity.”</p>
                    <p className="mt-3 text-sm text-amber-300">Psalm 133:1</p>
                  </div>

                  <p className="mt-8 text-sm leading-7 text-white/65">Our goal is to make church discovery and participation simple, welcoming, and meaningful for everyone.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-600">Who we are</p>
            <h2 className="mt-4 font-sans text-4xl font-black leading-tight sm:text-5xl">A platform built around <span className="text-amber-500">faith and people.</span></h2>
          </Reveal>

          <Reveal direction="right" delay={140} className="space-y-5 text-base leading-8 text-slate-600">
            <p>CC Church Connect provides a central platform where individuals can discover their desired churches and connect with the services, people, and communities around them.</p>
            <p>The system is designed for church visitors, members, families, church leaders, and anyone looking for a place to worship, fellowship, serve, learn, and grow.</p>
            <p>Instead of searching through many separate platforms, users can use CC Church Connect to find churches, view church information, discover services, explore opportunities, and begin their journey with a church community.</p>
            <p>The platform is built on the belief that technology should help people get closer to God and closer to one another, not replace the importance of real Christian community.</p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute right-0 top-0 size-96 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-600">What the platform provides</p>
                <h2 className="mt-4 font-sans text-4xl font-black sm:text-5xl">More than a church directory.</h2>
                <p className="mt-5 leading-7 text-slate-600">CC Church Connect is being developed as a complete church connection ecosystem. It helps people find a church and creates a clear path toward belonging, participation, and spiritual growth.</p>
              </div>
              <Link to="/find-a-church" className="group inline-flex w-fit items-center gap-2 font-bold text-amber-600 transition duration-300 hover:translate-x-1 hover:text-amber-700">Browse churches <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 100} direction="scale">
                <article className="group h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-500 hover:-translate-y-2 hover:border-amber-300 hover:bg-white hover:shadow-[0_18px_40px_rgba(11,27,69,.1)]">
                  <div className="grid size-12 place-items-center rounded-xl bg-[#0b1b45] text-amber-400 transition duration-500 group-hover:rotate-[-6deg] group-hover:bg-amber-400 group-hover:text-slate-950"><Icon size={23} /></div>
                  <h3 className="mt-5 font-sans text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#101c39] px-5 py-16 text-white sm:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-1/2 size-80 -translate-y-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-300">Intelligent connection</p>
            <h2 className="mt-4 font-sans text-4xl font-black leading-tight sm:text-5xl">Meet the CC Church Connect <span className="text-amber-400">AI Assistant.</span></h2>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-amber-300 transition duration-300 hover:translate-x-1 hover:text-amber-200">Ask us about the platform <ArrowRight size={17} /></Link>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex items-start gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-amber-400 text-slate-950"><Bot size={25} /></div>
                <div><h3 className="font-sans text-2xl font-bold">Help when you need it</h3><p className="mt-3 leading-7 text-white/70">The CC Church Connect AI Assistant is designed to help users navigate the platform, understand church information, discover relevant services, and find the right next step.</p></div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-950/30 p-4 transition duration-300 hover:-translate-y-1 hover:bg-slate-950/50"><Search className="text-amber-300" size={21} /><p className="mt-3 font-semibold">Guided discovery</p><p className="mt-2 text-sm leading-6 text-white/60">Get help finding churches and services that fit your needs.</p></div>
                <div className="rounded-2xl bg-slate-950/30 p-4 transition duration-300 hover:-translate-y-1 hover:bg-slate-950/50"><Sparkles className="text-amber-300" size={21} /><p className="mt-3 font-semibold">Simple answers</p><p className="mt-2 text-sm leading-6 text-white/60">Receive clear guidance while using the platform.</p></div>
              </div>
              <p className="mt-7 text-sm leading-7 text-white/55">The assistant supports connection and discovery. It does not replace pastors, church leaders, prayer, scripture, or personal fellowship.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <Reveal direction="left">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-600">How to use CC Church Connect</p>
              <h2 className="mt-4 font-sans text-4xl font-black leading-tight sm:text-5xl">Start with one simple step.</h2>
              <p className="mt-5 leading-7 text-slate-600">Whether you are new to church, visiting a new town, or looking for a new community, the process is simple.</p>
              <ActionLink to="/get-started" secondary light>Begin your journey</ActionLink>
            </Reveal>

            <div className="flex flex-col gap-5">
              {steps.map(([number, title, text], index) => (
                <Reveal key={number} delay={index * 120} direction="right">
                  <div className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-500 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber-400 font-bold text-slate-950 transition duration-300 group-hover:scale-110">{number}</span>
                    <div><h3 className="font-sans text-xl font-bold">{title}</h3><p className="mt-2 leading-6 text-slate-600">{text}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-amber-400 px-5 py-16 text-slate-950 sm:px-8 lg:px-16">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-white/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <Reveal direction="left" className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-slate-800">The developer behind the platform</p>
            <h2 className="mt-4 font-sans text-4xl font-black sm:text-5xl">Built by Meison Mugwe Njonjo.</h2>
            <p className="mt-5 leading-7 text-slate-800">Meison is a young developer with a strong passion for God, Christ, the church, and the role technology can play in helping people connect with faith communities. CC Church Connect was created from that vision: to make church discovery more accessible while keeping people and spiritual community at the center.</p>
          </Reveal>

          <Reveal direction="right" delay={160}>
            <div className="shrink-0 rounded-2xl bg-slate-950 p-6 text-white shadow-xl transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
              <p className="text-sm text-white/60">Connect with the developer</p>
              <a href="tel:0701641896" className="mt-4 flex items-center gap-3 font-semibold transition duration-300 hover:translate-x-1 hover:text-amber-300"><Phone size={18} className="text-amber-400" />0701641896</a>
              <a href="mailto:meisonramsay@gmail.com" className="mt-3 flex items-center gap-3 font-semibold transition duration-300 hover:translate-x-1 hover:text-amber-300"><Mail size={18} className="text-amber-400" />meisonramsay@gmail.com</a>
              <p className="mt-3 flex items-center gap-3 text-sm text-white/70"><MapPin size={18} className="text-amber-400" />Nairobi, Kenya</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-5 py-16 text-center sm:px-8 lg:px-16 lg:py-24">
        <Reveal direction="scale" className="mx-auto max-w-3xl">
          <p className="font-serif text-3xl italic leading-10 text-[#0b1b45] sm:text-4xl">“Let us consider how we may spur one another on toward love and good deeds.”</p>
          <p className="mt-5 font-bold text-amber-600">Hebrews 10:24</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ActionLink to="/find-a-church">Find Your Church</ActionLink>
            <ActionLink to="/get-started" secondary light>Get Started</ActionLink>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
