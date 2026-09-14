import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  MapPin,
  Search,
  Sparkles,
  Star,
  Users,
  Video,
} from "lucide-react"
import { useEffect, useMemo, useState } from "react"

const slides = [
  "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=2200&q=85",
  "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=2200&q=85",
  "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=2200&q=85",
]

const churches = [
  {
    name: "Grace Fellowship Church",
    city: "Nairobi",
    time: "9:00 AM",
    image:
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Riverside Community Church",
    city: "Nairobi",
    time: "8:30 AM",
    image:
      "https://images.unsplash.com/photo-1548625361-ec85f1c7f9a6?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "New Life Ministries",
    city: "Mombasa",
    time: "10:00 AM",
    image:
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Kingdom Embassy",
    city: "Kisumu",
    time: "9:00 AM",
    image:
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "City Harvest Church",
    city: "Nakuru",
    time: "9:30 AM",
    image:
      "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=900&q=80",
  },
]

function SearchBox() {
  const [query, setQuery] = useState("")
  const [showResults, setShowResults] = useState(false)

  const results = useMemo(() => {
    return churches.filter(
      (church) =>
        church.name.toLowerCase().includes(query.toLowerCase()) ||
        church.city.toLowerCase().includes(query.toLowerCase()),
    )
  }, [query])

  return (
    <div className="relative max-w-3xl">
      <div className="flex rounded-full border-4 border-white/70 bg-white p-1 shadow-2xl">
        <Search className="ml-4 mt-3 shrink-0 text-slate-900" size={22} />

        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setShowResults(true)
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") setShowResults(true)
          }}
          placeholder="Search for a church name, location or keyword..."
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:text-base"
        />

        <button
          type="button"
          onClick={() => setShowResults(true)}
          className="rounded-full bg-amber-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-300 hover:shadow-[0_0_25px_rgba(251,191,36,.7)]"
        >
          Search
        </button>
      </div>

      {showResults && (
        <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 rounded-2xl border border-white/20 bg-slate-950/95 p-3 shadow-xl backdrop-blur-xl">
          <p className="px-3 pb-2 text-xs font-bold uppercase tracking-widest text-amber-300">
            {results.length ? "Churches found" : "No churches found"}
          </p>

          {results.slice(0, 3).map((church) => (
            <a
              key={church.name}
              href="/find-a-church"
              className="flex justify-between rounded-xl px-3 py-2 text-sm text-white transition hover:bg-white/10"
            >
              <span>{church.name}</span>
              <span className="text-white/60">{church.city}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <section
        id="home"
        className="relative min-h-[680px] overflow-hidden bg-[#071529] text-white"
      >
        {slides.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === slide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(5,18,38,.96), rgba(5,18,38,.72), rgba(5,18,38,.12)), url(${image})`,
            }}
          />
        ))}

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-5 pb-16 pt-36 sm:px-8 lg:px-16">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.32em] text-amber-300">
              The ultimate church connection
            </p>

            <h1 className="text-4xl font-black leading-[1.05] sm:text-6xl">
              Find Your Church.
              <br />
              Be Part of{" "}
              <span className="text-amber-400 drop-shadow-[0_0_18px_rgba(251,191,36,.5)]">
                Something Bigger.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-xl">
              CC Church Connect brings churches, people, events, giving, and
              more together in one place.
            </p>

            <div className="mt-8">
              <SearchBox />
            </div>

            <div className="mt-6 flex flex-wrap gap-5 text-sm">
              <a href="/find-a-church" className="flex gap-2 hover:text-amber-300">
                <MapPin size={18} /> Near Me
              </a>
              <a href="/find-a-church" className="flex gap-2 hover:text-amber-300">
                <Star size={18} /> Top Rated
              </a>
              <a href="/live" className="flex gap-2 hover:text-amber-300">
                <Video size={18} /> Live Streaming
              </a>
              <a href="/find-a-church" className="flex gap-2 hover:text-amber-300">
                <Heart size={18} /> All Churches
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-7 right-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setSlide((slide - 1 + slides.length) % slides.length)
            }
            className="rounded-full border border-white/30 p-2 hover:bg-white/15"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>

          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSlide(index)}
              className={`h-2 rounded-full ${
                index === slide ? "w-8 bg-amber-400" : "w-2 bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}

          <button
            type="button"
            onClick={() => setSlide((slide + 1) % slides.length)}
            className="rounded-full border border-white/30 p-2 hover:bg-white/15"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      <section id="features" className="bg-white px-5 py-16 text-[#0b1b45] sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black sm:text-4xl">
                Explore Featured Churches
              </h2>
              <p className="mt-2 text-slate-500">
                Discover churches in your area and join a community of faith.
              </p>
            </div>

            <a
              href="/find-a-church"
              className="hidden items-center gap-2 text-sm font-semibold text-amber-600 sm:flex"
            >
              View All Churches <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {churches.map((church) => (
              <article
                key={church.name}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:border-amber-300 hover:shadow-[0_18px_40px_rgba(245,158,11,.2)]"
              >
                <div
                  className="h-28 bg-cover bg-center"
                  style={{ backgroundImage: `url(${church.image})` }}
                />

                <div className="p-3">
                  <h3 className="truncate font-bold">{church.name}</h3>

                  <p className="mt-2 flex gap-1 text-xs text-slate-600">
                    <MapPin size={13} className="text-amber-500" />
                    {church.city}
                  </p>

                  <p className="mt-1 flex gap-1 text-xs text-slate-600">
                    <Clock3 size={13} className="text-amber-500" />
                    Sunday Service · {church.time}
                  </p>

                  <a
                    href="/find-a-church"
                    className="mt-3 block rounded-full bg-amber-400 py-2 text-center text-xs font-bold text-slate-950 hover:bg-amber-300 hover:shadow-[0_0_18px_rgba(251,191,36,.6)]"
                  >
                    Visit Church
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#101c39] px-5 py-16 text-white sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.3em] text-amber-300">
              Simple steps
            </p>
            <h2 className="mt-3 text-4xl font-black">How It Works</h2>
            <p className="mt-4 max-w-sm leading-7 text-white/70">
              Get started in just a few clicks and be part of a church
              community today.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {[
              [Search, "Find Your Church", "Search or browse nearby churches."],
              [Users, "Create Your Account", "Sign up using your phone or email."],
              [CalendarDays, "Explore & Engage", "Join events and watch live services."],
              [Heart, "Give & Support", "Tithe, offer or donate securely."],
              [Sparkles, "Grow Together", "Be part of a community that serves."],
            ].map(([Icon, title, text], index) => (
              <div key={title}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid size-7 place-items-center rounded-full bg-amber-400 text-sm font-bold text-slate-950">
                    {index + 1}
                  </span>
                  <Icon size={27} />
                </div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}