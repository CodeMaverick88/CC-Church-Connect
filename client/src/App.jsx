import { BrowserRouter, Link, Navigate, Outlet, Route, Routes } from "react-router-dom"

import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Footer from "./components/Footer.jsx"
import FindAChurch from "./pages/Find a Church.jsx"

function SiteLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

function HomePage() {
  return (
    <main>
      <Hero />
    </main>
  )
}

function SimplePage({ title, description }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 pb-16 pt-32 text-center">
      <section className="max-w-2xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
          CC Church Connect
        </p>

        <h1 className="font-sans text-4xl font-black text-[#0b1b45] sm:text-5xl">
          {title}
        </h1>

        <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>

        <Link
          to="/"
          className="mt-8 inline-flex rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300"
        >
          Back Home
        </Link>
      </section>
    </main>
  )
}

function AboutPage() {
  return (
    <SimplePage
      title="About Us"
      description="CC Church Connect helps people find community, grow in faith, and serve together."
    />
  )
}

function ContactPage() {
  return (
    <SimplePage
      title="Contact Us"
      description="Have a question? Reach out to the CC Church Connect team and we will be happy to help."
    />
  )
}

function GetStartedPage() {
  return (
    <SimplePage
      title="Get Started"
      description="Create your CC Church Connect account and become part of a church community."
    />
  )
}

function EventsPage() {
  return (
    <SimplePage
      title="Church Events"
      description="Church events and community activities will appear here."
    />
  )
}

function LivePage() {
  return (
    <SimplePage
      title="Live Streaming"
      description="Live church services will appear here."
    />
  )
}

function GivingPage() {
  return (
    <SimplePage
      title="Give and Support"
      description="Secure church giving and support features will appear here."
    />
  )
}

function NotFoundPage() {
  return (
    <SimplePage
      title="Page Not Found"
      description="Sorry, the page you are looking for does not exist."
    />
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/find-a-church" element={<FindAChurch />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/giving" element={<GivingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
