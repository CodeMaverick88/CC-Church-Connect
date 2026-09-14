import { Globe, Link, Mail, MessageCircle, Send } from "lucide-react"

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#071529] px-5 py-14 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-4">
          <div>
            <a
              href="#home"
              className="text-4xl font-black text-white drop-shadow-[0_0_16px_rgba(251,191,36,.5)]"
            >
              CC <span className="text-amber-400">Church Connect</span>
            </a>

            <p className="mt-5 max-w-sm leading-7 text-white/65">
              Connecting people to churches, faith, and a community that helps
              everyone grow.
            </p>

            <div className="mt-6 flex gap-3">
              {[Globe, MessageCircle, Send, Link].map((Icon, index) => (
                <a
                  key={index}
                  href="#contact"
                  className="rounded-full border border-white/15 p-2 transition hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-amber-300">Discover</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <a href="/find-a-church">Find a Church</a>
              <a href="/events">Church Events</a>
              <a href="/live">Live Streaming</a>
              <a href="/giving">Give & Support</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-amber-300">Company</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <a href="#about">About Us</a>
              <a href="#features">Features</a>
              <a href="/pricing">Pricing</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-amber-300">Contact</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <a href="mailto:hello@ccchurchconnect.com">
                <Mail className="mr-2 inline" size={16} />
                hello@ccchurchconnect.com
              </a>
              <p>Nairobi, Kenya</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-sm text-white/50 sm:flex-row">
          <p>© 2025 CC Church Connect. All rights reserved.</p>
          <p>
            Developed by{" "}
            <span className="font-semibold text-amber-300">
              Meison Mugwe Njonjo
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}