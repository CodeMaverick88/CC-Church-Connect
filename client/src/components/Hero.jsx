import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Heart,
  MapPin,
  Search,
  Sparkles,
  Users,
} from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const images = [
  "/cross 2.jpg",
  "/church of latter day saints.jpg",
  "/church interior 3.jpeg",
  "/hands lifted 1.jpg",
  "/cross 1.jpg",
  "/church interior 4.jpg",
]

const churches = [
  {
    name: "Grace Fellowship Church",
    city: "Nairobi",
    time: "9:00 AM",
    image: "/Catholic_Church_in_Mombasa.jpeg",
  },
  {
    name: "Riverside Community Church",
    city: "Nairobi",
    time: "8:30 AM",
    image: "/church interior.jpeg",
  },
  {
    name: "New Life Ministries",
    city: "Mombasa",
    time: "10:00 AM",
    image: "/church interior 1.jpeg",
  },
  {
    name: "Kingdom Embassy",
    city: "Kisumu",
    time: "9:00 AM",
    image: "/cross 3.jpeg",
  },
  {
    name: "City Harvest Church",
    city: "Nakuru",
    time: "9:30 AM",
    image: "/church of latter day saints.jpg",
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
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const hiddenTransform = {
    up: "translate-y-10",
    left: "-translate-x-10",
    right: "translate-x-10",
    scale: "scale-95",
  }[direction]

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-[opacity,transform,filter] duration-1200 ease-[cubic-bezier(.22,1,.36,1)] ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100 blur-0"
          : `${hiddenTransform} opacity-0 blur-md`
      } ${className}`}
    >
      {children}
    </div>
  )
}

function findChurchUrl(church) {
  return `/find-a-church?church=${encodeURIComponent(church.name)}`
}

function SearchBox() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const results = useMemo(() => {
    const search = query.toLowerCase().trim()
    if (!search) return churches

    return churches.filter(
      (church) =>
        church.name.toLowerCase().includes(search) ||
        church.city.toLowerCase().includes(search),
    )
  }, [query])

  const submitSearch = () => {
    const search = query.trim()
    if (search) {
      navigate(`/find-a-church?search=${encodeURIComponent(search)}`)
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="relative z-20 w-full max-w-3xl">
      <div className="flex w-full items-center rounded-full border-4 border-white/70 bg-white p-1 shadow-2xl transition duration-500 focus-within:border-amber-300 focus-within:shadow-[0_0_35px_rgba(251,191,36,.3)]">
        <Search className="ml-3 shrink-0 text-slate-900 sm:ml-4" size={22} />

        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setSubmitted(false)
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing || event.keyCode === 229) return
            if (event.key === "Enter") submitSearch()
          }}
          placeholder="Search for a church, location or keyword..."
          aria-label="Search for churches"
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:px-4 sm:text-base"
        />

        <button
          type="button"
          onClick={submitSearch}
          className="shrink-0 rounded-full bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_0_28px_rgba(251,191,36,.75)] sm:px-7 sm:text-base"
        >
          Search
        </button>
      </div>

      {submitted && (
        <div className="absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-white/20 bg-slate-950/95 p-3 text-sm shadow-xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="px-3 pb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            {results.length ? "Churches found" : "No churches found"}
          </p>

          {results.slice(0, 3).map((church) => (
            <Link
              to={findChurchUrl(church)}
              key={church.name}
              onClick={() => setSubmitted(false)}
              className="flex items-center justify-between rounded-xl px-3 py-3 text-white transition duration-300 hover:translate-x-1 hover:bg-white/10 hover:text-amber-300"
            >
              <span>{church.name}</span>
              <span className="text-xs text-white/60">{church.city}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0)
  const [heroReady, setHeroReady] = useState(false)

  useEffect(() => {
    const entranceTimer = window.setTimeout(() => setHeroReady(true), 80)
    const imageTimer = window.setInterval(() => {
      setCurrentImage((current) => (current + 1) % images.length)
    }, 5500)

    return () => {
      window.clearTimeout(entranceTimer)
      window.clearInterval(imageTimer)
    }
  }, [])

  return (
    <>
      <section
        id="home"
        className="relative isolate min-h-[680px] overflow-hidden bg-[#071529] text-white sm:min-h-[740px]"
      >
        {images.map((image, index) => (
          <div
            key={image}
            aria-hidden="true"
            className={`absolute inset-0 bg-cover bg-center transition-[opacity,transform,filter] duration-[1800ms] ease-in-out ${
              index === currentImage
                ? "scale-100 opacity-100 blur-0"
                : "scale-110 opacity-0 blur-sm"
            }`}
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(5,18,38,.97) 0%, rgba(5,18,38,.8) 43%, rgba(5,18,38,.22) 100%), url("${image}")`,
            }}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(251,191,36,.12),transparent_30%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071529]/20 via-transparent to-[#071529]/40" />

        <div className="relative mx-auto flex min-h-[680px] w-full max-w-7xl items-center px-5 pb-16 pt-36 sm:min-h-[740px] sm:px-8 lg:px-16">
          <div className="w-full max-w-3xl">
            <div className={`transition-all duration-1000 ease-[cubic-bezier(.22,1,.36,1)] ${heroReady ? "translate-y-0 opacity-100 blur-0" : "translate-y-8 opacity-0 blur-md"}`}>
              <p className="mb-5 inline-block border-b-2 border-amber-400 pb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-amber-300 sm:text-xs sm:tracking-[0.32em]">
                The ultimate church connection
              </p>
            </div>

            <h1 className={`max-w-3xl font-sans text-4xl font-black leading-[1.08] tracking-tight transition-all delay-150 duration-1000 ease-[cubic-bezier(.22,1,.36,1)] sm:text-6xl lg:text-7xl ${heroReady ? "translate-y-0 opacity-100 blur-0" : "translate-y-10 opacity-0 blur-md"}`}>
              <span className="block text-white">Find Your Church.</span>
              <span className="mt-2 block text-white">
                Be Part of <span className="text-amber-400">Something Bigger.</span>
              </span>
            </h1>

            <p className={`mt-7 max-w-2xl border-l-2 border-amber-400 pl-4 text-base leading-7 text-white/80 transition-all delay-300 duration-1000 ease-[cubic-bezier(.22,1,.36,1)] sm:text-xl ${heroReady ? "translate-y-0 opacity-100 blur-0" : "translate-y-8 opacity-0 blur-md"}`}>
              CC Church Connect brings churches, people, events, giving, and more together in one place. Find your community and grow together.
            </p>

            <div className={`mt-8 transition-all delay-500 duration-1000 ease-[cubic-bezier(.22,1,.36,1)] ${heroReady ? "translate-y-0 opacity-100 blur-0" : "translate-y-8 opacity-0 blur-md"}`}>
              <SearchBox />
            </div>

            <div className={`mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/90 transition-all delay-700 duration-1000 ease-[cubic-bezier(.22,1,.36,1)] ${heroReady ? "translate-y-0 opacity-100 blur-0" : "translate-y-8 opacity-0 blur-md"}`}>
              <Link
                to="/find-a-church?filter=nearby"
                className="flex items-center gap-2 transition duration-300 hover:-translate-y-1 hover:text-amber-300 hover:drop-shadow-[0_0_12px_rgba(251,191,36,.75)] hover:underline hover:underline-offset-4"
              >
                <MapPin size={18} />
                Near Me
              </Link>

              <Link
                to="/find-a-church?filter=all"
                className="flex items-center gap-2 transition duration-300 hover:-translate-y-1 hover:text-amber-300 hover:drop-shadow-[0_0_12px_rgba(251,191,36,.75)] hover:underline hover:underline-offset-4"
              >
                <Heart size={18} />
                All Churches
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white px-5 py-14 text-[#0b1b45] sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" direction="up">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-amber-600">Find your community</p>
              <h2 className="font-sans text-3xl font-black sm:text-4xl">Explore Featured Churches</h2>
              <p className="mt-4 text-sm text-slate-500 sm:text-base">Discover churches in your area and join a community of faith.</p>
            </div>

            <Link to="/find-a-church?filter=all" className="flex w-fit items-center gap-2 font-semibold text-amber-600 transition duration-300 hover:translate-x-1 hover:text-amber-700">
              View All Churches
              <ArrowRight size={18} />
            </Link>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {churches.map((church, index) => (
              <Reveal key={church.name} delay={index * 100} direction="scale">
                <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:border-amber-300 hover:shadow-[0_16px_36px_rgba(245,158,11,.28)]">
                  <div className="h-36 overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url("${church.image}")` }}>
                    <div className="h-full w-full bg-slate-950/10 transition duration-500 group-hover:scale-110 group-hover:bg-transparent" />
                  </div>

                  <div className="bg-white p-4">
                    <h3 className="font-sans text-base font-black text-[#0b1b45]">{church.name}</h3>
                    <p className="mt-3 flex items-center gap-1 text-xs text-slate-600"><MapPin size={13} className="text-amber-500" />{church.city}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-600"><Clock3 size={13} className="text-amber-500" />Sunday Service · {church.time}</p>
                    <Link to={findChurchUrl(church)} className="mt-4 block rounded-full bg-amber-400 py-2.5 text-center text-xs font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_0_20px_rgba(251,191,36,.7)]">Visit Church</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#101c39] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_2fr]">
          <Reveal direction="left">
            <p className="inline-block border-b-2 border-amber-400 pb-2 text-xs font-bold uppercase tracking-[0.3em] text-amber-300">Simple steps</p>
            <h2 className="mt-5 font-sans text-4xl font-black text-white">How <span className="text-amber-400">It Works</span></h2>
            <p className="mt-6 max-w-sm leading-7 text-white/70">Get started in just a few clicks and be part of a church community today.</p>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["1", Search, "Find Your Church", "Search for your church or browse nearby churches."],
              ["2", Users, "Create Your Account", "Sign up quickly using your phone or email."],
              ["3", CalendarDays, "Explore & Engage", "Join events, watch live services, and more."],
              ["4", Sparkles, "Grow Together", "Be part of a community that prays and serves."],
              ["5", Heart, "Give & Support", "Tithe, offer or donate securely."],
            ].map(([number, Icon, title, copy], index) => (
              <Reveal key={title} delay={index * 100} direction="up">
                <div>
                  <div className="mb-4 flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-amber-400 text-sm font-bold text-slate-950">{number}</span><Icon size={28} className="text-white" /></div>
                  <h3 className="font-sans text-base font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
