import { Link, BrowserRouter, Outlet, Route, Routes } from "react-router-dom"

import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Footer from "./components/Footer.jsx"
import FindAChurch from "./pages/Find a Church.jsx"
import About from "./pages/About.jsx"
import Contact from "./pages/Contact.jsx"
import AdminPortal from "./pages/AdminPortal.jsx"
import GetStarted from "./pages/Get Started.jsx"
import ChurchView from "./pages/ChurchView.jsx"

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
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">CC Church Connect</p>
        <h1 className="font-sans text-4xl font-black text-[#0b1b45] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
        <Link to="/" className="mt-8 inline-flex rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-amber-300">Back Home</Link>
      </section>
    </main>
  )
}

function EventsPage() {
  return <SimplePage title="Church Events" description="Church events and community activities will appear here." />
}

function LivePage() {
  return <SimplePage title="Live Streaming" description="Live church services will appear here." />
}

function GivingPage() {
  return <SimplePage title="Give and Support" description="Secure church giving and support features will appear here." />
}

function NotFoundPage() {
  return <SimplePage title="Page Not Found" description="Sorry, the page you are looking for does not exist." />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminPortal />} />
        <Route path="/church/:churchId" element={<ChurchView />} />
        <Route path="/church/:churchId/:section" element={<ChurchView />} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/find-a-church" element={<FindAChurch />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/get-started" element={<GetStarted />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
