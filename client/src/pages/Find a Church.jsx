import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  LocateFixed,
  MapPin,
  Search,
  UserRound,
  X,
} from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"

const churches = [
  {
    id: 1,
    name: "Grace Fellowship Church",
    location: "Kikuyu, Kiambu County",
    town: "Kikuyu",
    county: "Kiambu",
    service: "Sunday · 9:00 AM",
    pastor: "Pastor John Mwangi",
    theme: "Faith, love, and community",
    status: "Open",
    latitude: -1.2456,
    longitude: 36.6627,
    image: "/Catholic_Church_in_Mombasa.jpeg",
    description:
      "Grace Fellowship Church is a welcoming Christian community committed to helping people grow in faith, love, service, and fellowship.",
  },
  {
    id: 2,
    name: "Riverside Community Church",
    location: "Westlands, Nairobi County",
    town: "Westlands",
    county: "Nairobi",
    service: "Sunday · 8:30 AM",
    pastor: "Pastor David Kamau",
    theme: "Growing together in Christ",
    status: "Open",
    latitude: -1.2676,
    longitude: 36.8025,
    image: "/church interior.jpeg",
    description:
      "Riverside Community Church is a family-focused church built around worship, biblical teaching, and practical community support.",
  },
  {
    id: 3,
    name: "New Life Ministries",
    location: "Nyali, Mombasa County",
    town: "Nyali",
    county: "Mombasa",
    service: "Sunday · 10:00 AM",
    pastor: "Pastor Samuel Otieno",
    theme: "New life and purpose",
    status: "Open",
    latitude: -4.0435,
    longitude: 39.6682,
    image: "/church interior 1.jpeg",
    description:
      "New Life Ministries helps people discover hope, purpose, and a deeper relationship with God through teaching and fellowship.",
  },
  {
    id: 4,
    name: "Kingdom Embassy",
    location: "Milimani, Kisumu County",
    town: "Kisumu",
    county: "Kisumu",
    service: "Sunday · 9:00 AM",
    pastor: "Pastor Peter Ochieng",
    theme: "Serving the kingdom",
    status: "Open",
    latitude: -0.1022,
    longitude: 34.7617,
    image: "/cross 3.jpeg",
    description:
      "Kingdom Embassy is a vibrant Christian community that equips people to serve God and make a difference in their communities.",
  },
  {
    id: 5,
    name: "City Harvest Church",
    location: "Lanet, Nakuru County",
    town: "Nakuru",
    county: "Nakuru",
    service: "Sunday · 9:30 AM",
    pastor: "Pastor Mary Wanjiku",
    theme: "Harvesting hope together",
    status: "Open",
    latitude: -0.3031,
    longitude: 36.08,
    image: "/church of latter day saints.jpg",
    description:
      "City Harvest Church is passionate about worship, discipleship, generosity, outreach, and community growth.",
  },
]

function calculateDistance(lat1, lon1, lat2, lon2) {
  const earthRadius = 6371
  const toRadians = (value) => (value * Math.PI) / 180

  const latitudeDifference = toRadians(lat2 - lat1)
  const longitudeDifference = toRadians(lon2 - lon1)

  const value =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(longitudeDifference / 2) ** 2

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(value), Math.sqrt(1 - value))
  )
}

function Reveal({ children, className = "", delay = 0 }) {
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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-[opacity,transform,filter] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] ${
        visible
          ? "translate-y-0 scale-100 opacity-100 blur-0"
          : "translate-y-8 scale-[.985] opacity-0 blur-[3px]"
      } ${className}`}
    >
      {children}
    </div>
  )
}

function ChurchCard({ church, onSelect }) {
  return (
    <article className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_18px_45px_rgba(11,27,69,.12)] lg:grid-cols-[210px_1fr]">
      <img
        src={church.image}
        alt={church.name}
        className="h-52 w-full object-cover transition duration-700 group-hover:scale-105 lg:h-full lg:min-h-[250px]"
      />

      <div className="flex flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-sans text-xl font-bold leading-tight text-[#0b1b45] sm:text-2xl">
            {church.name}
          </h2>

          <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {church.status}
          </span>
        </div>

        <p className="mt-4 flex items-center gap-2 text-sm text-slate-600">
          <MapPin size={17} className="shrink-0 text-amber-500" />
          {church.location}
        </p>

        <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <Clock3 size={17} className="shrink-0 text-amber-500" />
          {church.service}
        </p>

        <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
          {church.description}
        </p>

        <button
          type="button"
          onClick={() => onSelect(church)}
          className="relative z-10 mt-5 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0b1b45] px-4 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-slate-950 hover:shadow-[0_8px_24px_rgba(251,191,36,.3)] sm:w-fit"
        >
          View Church
          <ArrowRight size={17} />
        </button>
      </div>
    </article>
  )
}

function ChurchProfile({ church, onClose }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [showLoginMessage, setShowLoginMessage] = useState(false)

  useEffect(() => {
    const timer = requestAnimationFrame(() => setIsVisible(true))

    return () => cancelAnimationFrame(timer)
  }, [])

  function closeProfile() {
    setIsClosing(true)

    window.setTimeout(() => {
      onClose()
    }, 450)
  }

  return (
    <div
      className={`fixed inset-0 z-[70] overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm transition-opacity duration-500 ease-out sm:p-8 ${
        isVisible && !isClosing ? "opacity-100" : "opacity-0"
      }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeProfile()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="church-profile-title"
        className={`relative z-[71] mx-auto my-2 min-h-[calc(100vh-1rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:my-8 sm:min-h-0 ${
          isVisible && !isClosing
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-10 scale-[0.97] opacity-0"
        }`}
      >
        <div className="relative">
          <img
            src={church.image}
            alt={church.name}
            className="h-60 w-full object-cover sm:h-80 lg:h-[360px]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />

          <button
            type="button"
            onClick={closeProfile}
            aria-label="Close church profile"
            className="absolute right-5 top-5 z-10 rounded-full bg-white/95 p-3 text-slate-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-amber-400"
          >
            <X size={21} />
          </button>
        </div>

        <div className="p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 border-b border-slate-200 pb-7 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
                Church profile
              </p>

              <h2
                id="church-profile-title"
                className="mt-3 max-w-3xl font-sans text-3xl font-black leading-tight text-[#0b1b45] sm:text-4xl"
              >
                {church.name}
              </h2>

              <p className="mt-4 flex items-center gap-2 text-slate-600">
                <MapPin size={18} className="shrink-0 text-amber-500" />
                {church.location}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowLoginMessage(true)}
              className="relative z-10 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-3 font-bold text-slate-950 shadow-[0_4px_16px_rgba(245,158,11,.25)] transition duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_8px_28px_rgba(251,191,36,.65)] sm:w-auto"
            >
              <CheckCircle2 size={18} />
              Join Church
            </button>
          </div>

          {showLoginMessage && (
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold text-amber-950">
                  Please log in first
                </p>
                <p className="mt-1 text-sm text-amber-800">
                  Create your account before joining this church.
                </p>
              </div>

              <Link
                to="/get-started"
                className="relative z-10 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-3 font-bold text-slate-950 shadow-[0_4px_16px_rgba(245,158,11,.25)] transition duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_8px_28px_rgba(251,191,36,.65)] sm:w-auto"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </div>
          )}

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_.7fr]">
            <div>
              <h3 className="font-sans text-2xl font-bold text-[#0b1b45]">
                About {church.name}
              </h3>

              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                {church.description}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Church theme
                  </p>
                  <p className="mt-2 font-semibold text-[#0b1b45]">
                    {church.theme}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Main pastor
                  </p>
                  <p className="mt-2 font-semibold text-[#0b1b45]">
                    {church.pastor}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b1b45] p-6 text-white">
              <h3 className="font-sans text-xl font-bold">Church details</h3>

              <div className="mt-6 flex flex-col gap-5 text-sm text-white/80">
                <p className="flex items-center gap-3">
                  <MapPin className="shrink-0 text-amber-400" size={18} />
                  {church.location}
                </p>

                <p className="flex items-center gap-3">
                  <Clock3 className="shrink-0 text-amber-400" size={18} />
                  {church.service}
                </p>

                <p className="flex items-center gap-3">
                  <CalendarDays className="shrink-0 text-amber-400" size={18} />
                  Weekly Sunday service
                </p>

                <p className="flex items-center gap-3">
                  <UserRound className="shrink-0 text-amber-400" size={18} />
                  {church.pastor}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function FindAChurch() {
  const [searchParams] = useSearchParams()
  const initialSearch = searchParams.get("search") || ""
  const initialFilter = searchParams.get("filter") || ""
  const initialChurchName = searchParams.get("church") || ""

  const [query, setQuery] = useState(initialSearch)
  const [selectedChurch, setSelectedChurch] = useState(
    churches.find((church) => church.name === initialChurchName) || null,
  )
  const [nearbyMode, setNearbyMode] = useState(initialFilter === "nearby")
  const [isLocating, setIsLocating] = useState(false)
  const [locationMessage, setLocationMessage] = useState("")
  const [locationError, setLocationError] = useState("")
  const [churchDistances, setChurchDistances] = useState({})

  useEffect(() => {
    const requestedChurch = searchParams.get("church")
    const requestedSearch = searchParams.get("search") || ""
    const requestedFilter = searchParams.get("filter") || ""

    setQuery(requestedSearch)
    setNearbyMode(requestedFilter === "nearby")

    if (requestedChurch) {
      setSelectedChurch(
        churches.find((church) => church.name === requestedChurch) || null,
      )
    }
  }, [searchParams])

  const filteredChurches = useMemo(() => {
    const search = query.toLowerCase().trim()

    const results = churches
      .filter((church) => {
        if (!search) return true

        return [church.name, church.town, church.location, church.county].some(
          (value) => value.toLowerCase().includes(search),
        )
      })
      .map((church) => ({
        ...church,
        distance: churchDistances[church.id],
      }))

    if (!nearbyMode) return results

    return results.sort(
      (churchA, churchB) =>
        (churchA.distance ?? Infinity) - (churchB.distance ?? Infinity),
    )
  }, [query, nearbyMode, churchDistances])

  function findChurchesNearMe() {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.")
      return
    }

    setIsLocating(true)
    setLocationError("")
    setLocationMessage("Requesting your location...")

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords

        const distances = Object.fromEntries(
          churches.map((church) => [
            church.id,
            calculateDistance(
              latitude,
              longitude,
              church.latitude,
              church.longitude,
            ),
          ]),
        )

        setChurchDistances(distances)
        setNearbyMode(true)
        setIsLocating(false)
        setLocationMessage(
          "Churches are now ordered by distance from your location.",
        )
      },
      (error) => {
        setIsLocating(false)
        setLocationMessage("")

        setLocationError(
          error.code === error.PERMISSION_DENIED
            ? "Location permission was denied. Please allow access and try again."
            : "We could not get your location. Please try again.",
        )
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  return (
    <main className="min-h-screen animate-in fade-in bg-slate-50 text-[#0b1b45] duration-700">
      <section className="bg-[#071529] px-5 pb-16 pt-28 text-white sm:px-8 lg:px-16 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          {/* <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-white/70 transition duration-300 hover:-translate-x-1 hover:text-amber-300"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link> */}

          <div className="grid items-end gap-10 lg:grid-cols-[1fr_430px]">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <p className="inline-block border-b-2 border-amber-400 pb-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
                Find your community
              </p>

              <h1 className="mt-5 max-w-3xl font-sans text-4xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
                Find a Church.
                <span className="block text-amber-400">
                  Find Your Community.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                Search by church name, town, area, or county. View a church
                profile before deciding to join.
              </p>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <label
                htmlFor="church-search"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-200"
              >
                Search churches
              </label>

              <div className="flex items-center rounded-xl bg-white px-4">
                <Search className="shrink-0 text-slate-500" size={20} />

                <input
                  id="church-search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setNearbyMode(false)
                  }}
                  placeholder="Church, town, area..."
                  className="min-w-0 flex-1 bg-transparent px-3 py-3 text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={findChurchesNearMe}
                disabled={isLocating}
                className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-amber-400 px-5 py-3 font-bold text-amber-300 transition duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-slate-950 hover:shadow-[0_8px_25px_rgba(251,191,36,.5)] disabled:cursor-wait disabled:opacity-60"
              >
                <LocateFixed size={18} />
                {isLocating ? "Finding your location..." : "Find Churches Near Me"}
              </button>
            </div>
          </div>

          {locationMessage && (
            <p className="mt-5 text-sm text-amber-200">{locationMessage}</p>
          )}

          {locationError && (
            <p className="mt-5 rounded-xl border border-red-300/30 bg-red-400/10 p-3 text-sm text-red-100">
              {locationError}
            </p>
          )}
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-600">
                Church directory
              </p>

              <h2 className="mt-2 font-sans text-3xl font-black sm:text-4xl">
                {nearbyMode ? "Churches Near Your Location" : "Available Churches"}
              </h2>
            </div>

            <p className="text-sm text-slate-500">
              {filteredChurches.length} churches available
            </p>
          </div>

          {filteredChurches.length > 0 ? (
            <div className="grid gap-6 xl:grid-cols-2">
              {filteredChurches.map((church, index) => (
                <Reveal key={church.id} delay={index * 90}>
                <ChurchCard
                  key={church.id}
                  church={church}
                  onSelect={setSelectedChurch}
                />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <h2 className="font-sans text-xl font-bold">No churches found</h2>
              <p className="mt-2 text-slate-500">
                Try another church name, town, area, or county.
              </p>
            </div>
          )}
        </div>
      </section>

      {selectedChurch && (
        <ChurchProfile
          church={selectedChurch}
          onClose={() => setSelectedChurch(null)}
        />
      )}
    </main>
  )
}
