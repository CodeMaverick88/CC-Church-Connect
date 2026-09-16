import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Church,
  Edit3,
  Eye,
  ImagePlus,
  Loader2,
  LockKeyhole,
  LogOut,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserRound,
  X,
  Users,
  BarChart3,
  Settings,
  Home,
  Menu,
  ChevronDown,
  Zap,
  TrendingUp,
  Activity,
} from "lucide-react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const ADMIN_PASSWORD = "Rose&11230"
const SESSION_KEY = "cc-admin-authenticated"
const API_URL = "http://localhost:5000/api/churches"

// Beautiful background images for login
const BACKGROUND_IMAGES = [
  "https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=1200&q=80", // Money
  "https://images.unsplash.com/photo-1553938947-8c816227c49f?w=1200&q=80", // Bikes
  "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=1200&q=80", // Cars
  "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&q=80", // Luxury
  "https://images.unsplash.com/photo-1548839053-12921981d9a9?w=1200&q=80", // More luxury
]

const emptyChurch = {
  name: "",
  description: "",
  address: "",
  location: "",
  county: "",
  town: "",
  phone: "",
  email: "",
  website: "",
  pastor: "",
  service: "",
  serviceTime: "",
  theme: "",
  image: "",
  logo: "",
  coverImage: "",
}

const emptyUser = {
  name: "",
  email: "",
  phone: "",
  churchId: "",
  role: "member",
}

function Loading({ label = "Loading..." }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Loader2 size={17} className="animate-spin" />
      {label}
    </span>
  )
}

function Notice({ notice }) {
  if (!notice) return null

  const success = notice.type === "success"

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border p-4 text-sm font-bold ${
        success
          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
          : "border-red-300 bg-red-50 text-red-800"
      }`}
    >
      {success ? <CheckCircle2 size={20} /> : <X size={20} />}
      {notice.text}
    </div>
  )
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      {required ? " *" : ""}

      <input
        name={name}
        type={type}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10"
      />
    </label>
  )
}

function LoginGate({ onSuccess }) {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [bgImage, setBgImage] = useState(BACKGROUND_IMAGES[0])

  useEffect(() => {
    setBgImage(BACKGROUND_IMAGES[Math.floor(Math.random() * BACKGROUND_IMAGES.length)])
  }, [])

  function submit(event) {
    event.preventDefault()
    setLoading(true)
    setError("")

    window.setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, "true")
        onSuccess()
      } else {
        setError("Incorrect admin password.")
        setLoading(false)
      }
    }, 450)
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 text-white">
      {/* Background with image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bgImage}')`,
          filter: "blur(8px) brightness(0.4)",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(251,191,36,.16),transparent_30%),radial-gradient(circle_at_85%_80%,rgba(59,130,246,.16),transparent_32%)]" />

      <div className="relative w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-amber-300"
        >
          <ArrowLeft size={16} />
          Back to website
        </Link>

        <div className="rounded-[2rem] border border-white/15 bg-white/[0.08] p-7 shadow-2xl backdrop-blur-2xl sm:p-9">
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-amber-400 text-slate-950">
              <LockKeyhole size={26} />
            </span>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                Private area
              </p>
              <h1 className="mt-1 font-sans text-2xl font-black">
                Admin Portal
              </h1>
            </div>
          </div>

          <p className="mt-7 leading-7 text-white/65">
            Enter your password to manage your church network, users, and settings.
          </p>

          <form onSubmit={submit} className="mt-7">
            <div className="relative">
              <input
                autoFocus
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError("")
                }}
                placeholder="Admin password"
                className="w-full rounded-xl border border-white/15 bg-slate-950/40 px-4 py-3.5 pr-20 text-white outline-none placeholder:text-white/35 focus:border-amber-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-bold text-amber-300 hover:bg-white/10"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <p className="mt-3 rounded-xl border border-red-300/20 bg-red-400/10 p-3 text-sm text-red-100">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-5 flex w-full items-center justify-center rounded-xl bg-amber-400 px-5 py-3.5 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_8px_30px_rgba(251,191,36,.45)] disabled:cursor-wait disabled:opacity-60"
            >
              {loading ? <Loading label="Checking..." /> : "Enter portal"}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

function Sidebar({ activeSection, onNavigate, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "churches", label: "Churches", icon: Church },
    { id: "users", label: "Users", icon: Users },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-5 top-5 z-40 rounded-lg bg-amber-400 p-2 text-slate-950 lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 transform overflow-y-auto bg-gradient-to-b from-[#0b1b45] to-[#071529] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } z-30 lg:z-10`}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <span className="grid size-12 place-items-center rounded-xl bg-amber-400 font-black tracking-[-0.12em] text-[#0b1b45]">
              CC
            </span>
            <div>
              <p className="text-xs font-bold uppercase text-amber-300">Church</p>
              <p className="text-sm font-black">Connect</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  onNavigate(id)
                  setMobileOpen(false)
                }}
                className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition ${
                  activeSection === id
                    ? "bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/30"
                    : "text-white/70 hover:bg-white/10"
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-6 left-6 right-6 space-y-3 border-t border-white/10 pt-6">
          <button
            onClick={() => {
              onLogout()
              setMobileOpen(false)
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm font-bold text-red-300 transition hover:bg-red-500/20"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  )
}

function DashboardSection({ churches = [] }) {
  const totalChurches = churches.length
  const totalMembers = 45673 // Placeholder - would come from API
  const announcements = 93
  const pastorCount = churches.filter((c) => c.pastor).length

  const stats = [
    {
      label: "Total Churches",
      value: totalChurches,
      icon: Church,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Total Members",
      value: totalMembers.toLocaleString(),
      icon: Users,
      color: "from-green-500 to-green-600",
    },
    {
      label: "Announcements",
      value: announcements,
      icon: Activity,
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Active Pastors",
      value: pastorCount,
      icon: UserRound,
      color: "from-orange-500 to-orange-600",
    },
  ]

  return (
    <div className="space-y-7">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0b1b45] to-[#071529] p-6 text-white shadow-[0_24px_70px_rgba(7,21,41,.25)] sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 size-60 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold text-emerald-200">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
            Welcome back
          </div>

          <h2 className="mt-5 font-sans text-3xl font-black leading-tight sm:text-5xl">
            Church Management Hub
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-white/65">
            Manage your church network, members, events, and administrative tasks all in one place.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="group overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-600">{label}</p>
                <p className="mt-2 text-3xl font-black text-[#0b1b45]">
                  {value}
                </p>
              </div>
              <div className={`rounded-xl bg-gradient-to-br ${color} p-3 text-white`}>
                <Icon size={24} />
              </div>
            </div>
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full bg-gradient-to-r ${color} transition-all duration-500`}
                style={{ width: `${Math.min(100, (totalChurches || 0) * 10)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Churches */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
              Recent activity
            </p>
            <h3 className="mt-1 font-sans text-2xl font-black">
              Latest Churches
            </h3>
          </div>
          <TrendingUp className="text-amber-400" size={24} />
        </div>

        <div className="space-y-3">
          {churches.slice(0, 3).map((church) => (
            <div
              key={church.id}
              className="flex items-center gap-4 rounded-xl bg-slate-50 p-4 transition hover:bg-amber-50"
            >
              <div className="size-12 shrink-0 rounded-lg bg-[#071529] grid place-items-center text-amber-400">
                <Church size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900">{church.name}</p>
                <p className="text-sm text-slate-500">
                  {church.location || church.address || church.town}
                </p>
              </div>
              <CheckCircle2 className="text-emerald-500" size={20} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ChurchForm({ church, saving, onChange, onSubmit, onCancel }) {
  const [preview, setPreview] = useState(church.image || church.coverImage || "")

  useEffect(() => {
    setPreview(church.image || church.coverImage || "")
  }, [church])

  function previewLocalImage(event) {
    const file = event.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    setPreview(url)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Church name"
          name="name"
          value={church.name}
          onChange={onChange}
          placeholder="Grace Fellowship Church"
          required
        />

        <Field
          label="Pastor"
          name="pastor"
          value={church.pastor}
          onChange={onChange}
          placeholder="Pastor name"
        />

        <Field
          label="Phone"
          name="phone"
          value={church.phone}
          onChange={onChange}
          placeholder="0700 000 000"
        />

        <Field
          label="Email"
          name="email"
          type="email"
          value={church.email}
          onChange={onChange}
          placeholder="hello@church.org"
        />

        <Field
          label="Town"
          name="town"
          value={church.town}
          onChange={onChange}
          placeholder="Nairobi"
        />

        <Field
          label="County"
          name="county"
          value={church.county}
          onChange={onChange}
          placeholder="Nairobi County"
        />

        <Field
          label="Service time"
          name="service"
          value={church.service || church.serviceTime}
          onChange={onChange}
          placeholder="Sunday · 9:00 AM"
        />

        <Field
          label="Church theme"
          name="theme"
          value={church.theme}
          onChange={onChange}
          placeholder="Faith, love, and community"
        />
      </div>

      <Field
        label="Location / address"
        name="location"
        value={church.location || church.address}
        onChange={onChange}
        placeholder="Westlands, Nairobi County"
      />

      <Field
        label="Website"
        name="website"
        value={church.website}
        onChange={onChange}
        placeholder="https://church.org"
      />

      <label className="block text-sm font-semibold text-slate-700">
        Description

        <textarea
          name="description"
          value={church.description || ""}
          onChange={onChange}
          rows={4}
          placeholder="Tell people about this church..."
          className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10"
        />
      </label>

      <div className="rounded-2xl border border-dashed border-amber-300 bg-amber-50 p-4">
        <div className="flex items-start gap-3">
          <ImagePlus className="mt-0.5 shrink-0 text-amber-600" size={20} />

          <div className="min-w-0 flex-1">
            <p className="font-bold text-slate-800">Church image</p>

            <input
              name="image"
              value={church.image || ""}
              onChange={onChange}
              placeholder="https://.../church-image.jpg"
              className="mt-3 w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-amber-400"
            />

            <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-amber-700 transition hover:bg-amber-100">
              Preview local image
              <input
                type="file"
                accept="image/*"
                onChange={previewLocalImage}
                className="sr-only"
              />
            </label>
          </div>

          {preview && (
            <img
              src={preview}
              alt="Church preview"
              className="hidden size-20 rounded-xl object-cover sm:block"
              onError={() => setPreview("")}
            />
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-600 transition hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0b1b45] px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-amber-400 hover:text-slate-950 disabled:cursor-wait disabled:opacity-60"
        >
          {saving ? (
            <Loading label="Saving..." />
          ) : (
            <>
              <Check size={17} />
              Save church
            </>
          )}
        </button>
      </div>
    </form>
  )
}

function ChurchModal({ church, mode, saving, onClose, onSave, onChange }) {
  const editing = mode === "edit"

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="mx-auto my-3 max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl sm:my-8">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
              {editing ? "Edit record" : "New record"}
            </p>

            <h2 className="mt-1 font-sans text-2xl font-black text-[#0b1b45]">
              {editing ? church.name || "Edit church" : "Add a church"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close dialog"
          >
            <X size={21} />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          <ChurchForm
            church={church}
            saving={saving}
            onChange={onChange}
            onSubmit={onSave}
            onCancel={onClose}
          />
        </div>
      </section>
    </div>
  )
}

function ViewModal({ church, onClose }) {
  const image = church.image || church.coverImage || church.logo

  const details = [
    ["Location", church.location || church.address, MapPin],
    ["Pastor", church.pastor, UserRound],
    ["Service", church.service || church.serviceTime, CheckCircle2],
    ["Theme", church.theme, ShieldCheck],
  ]

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="mx-auto my-3 max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl sm:my-8">
        {image ? (
          <img
            src={image}
            alt={church.name}
            className="h-56 w-full object-cover sm:h-72"
          />
        ) : (
          <div className="grid h-48 place-items-center bg-gradient-to-br from-[#071529] to-[#17366d] text-amber-300">
            <Church size={64} />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
                Church profile
              </p>

              <h2 className="mt-2 font-sans text-3xl font-black text-[#0b1b45]">
                {church.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Close profile"
            >
              <X size={21} />
            </button>
          </div>

          <p className="mt-4 leading-7 text-slate-600">
            {church.description || "No description has been added yet."}
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {details.map(([label, value, Icon]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {label}
                </p>

                <p className="mt-2 flex items-center gap-2 font-semibold text-[#0b1b45]">
                  <Icon size={16} className="text-amber-500" />
                  {value || "Not provided"}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            {church.phone && (
              <a
                className="rounded-lg bg-slate-100 px-3 py-2 hover:bg-amber-100"
                href={`tel:${church.phone}`}
              >
                {church.phone}
              </a>
            )}

            {church.email && (
              <a
                className="rounded-lg bg-slate-100 px-3 py-2 hover:bg-amber-100"
                href={`mailto:${church.email}`}
              >
                {church.email}
              </a>
            )}

            {church.website && (
              <a
                className="rounded-lg bg-slate-100 px-3 py-2 hover:bg-amber-100"
                href={church.website}
                target="_blank"
                rel="noreferrer"
              >
                Website
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

function ChurchesSection({
  churches,
  loading,
  saving,
  search,
  onSearchChange,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onViewClick,
  onRefresh,
  deletingId,
  modal,
  draft,
  onModalClose,
  onSaveChurch,
  onDraftChange,
}) {
  const visibleChurches = useMemo(() => {
    const query = search.toLowerCase().trim()

    if (!query) return churches

    return churches.filter((church) =>
      [
        church.name,
        church.town,
        church.county,
        church.location,
        church.pastor,
      ].some((value) =>
        String(value || "").toLowerCase().includes(query),
      ),
    )
  }, [churches, search])

  return (
    <section className="space-y-7">
      {/* Header Section */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white shadow-lg sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/30 bg-white/[0.08] px-3 py-1.5 text-xs font-bold text-blue-100">
              <span className="size-2 animate-pulse rounded-full bg-blue-300" />
              Live directory data
            </div>

            <h2 className="mt-5 max-w-2xl font-sans text-3xl font-black leading-tight sm:text-5xl">
              Your church network, beautifully organized.
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-blue-100">
              View, create, edit, and remove church records directly through your church API.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-blue-100">
              <span className="rounded-lg bg-white/[0.12] px-3 py-2">
                {churches.length} records loaded
              </span>
              <span className="rounded-lg bg-white/[0.12] px-3 py-2">
                API connected
              </span>
              <span className="rounded-lg bg-white/[0.12] px-3 py-2">
                Owner access
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.12] px-4 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/20 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />
            {loading ? "Syncing" : "Refresh data"}
          </button>
        </div>
      </section>

      {/* Churches List */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
              Directory records
            </p>
            <h2 className="mt-1 font-sans text-2xl font-black">
              Your churches
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search churches..."
                className="rounded-xl border border-slate-200 py-2.5 pl-9 pr-4 outline-none focus:border-amber-400"
              />
            </label>

            <button
              type="button"
              onClick={onAddClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              <Plus size={17} />
              Add church
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-48 items-center justify-center text-slate-500">
            <Loading label="Loading real church data..." />
          </div>
        ) : visibleChurches.length === 0 ? (
          <div className="py-16 text-center">
            <Church size={38} className="mx-auto text-slate-300" />
            <h3 className="mt-4 font-sans text-xl font-bold">
              No churches found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or add your first church.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 xl:grid-cols-2">
            {visibleChurches.map((church) => {
              const image = church.image || church.coverImage || church.logo

              return (
                <article
                  key={church.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl"
                >
                  <div className="flex gap-4 p-4">
                    <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#071529] to-[#17366d]">
                      {image ? (
                        <img
                          src={image}
                          alt={church.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="grid h-full place-items-center text-amber-400">
                          <Church size={32} />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate font-sans text-lg font-black">
                            {church.name || "Unnamed church"}
                          </h3>

                          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                            <MapPin size={14} className="text-amber-500" />
                            {church.location ||
                              church.address ||
                              church.town ||
                              "Location not provided"}
                          </p>
                        </div>

                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase text-emerald-700">
                          Active
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-500">
                        {church.description || "No description provided."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-slate-50/70 p-3">
                    <button
                      type="button"
                      onClick={() => onViewClick(church)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-amber-100"
                    >
                      <Eye size={15} />
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditClick(church)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-amber-100"
                    >
                      <Edit3 size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteClick(church)}
                      disabled={deletingId === church.id}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                    >
                      {deletingId === church.id ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                      Delete
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Modals */}
      {modal === "add" || modal === "edit" ? (
        <ChurchModal
          church={draft}
          mode={modal}
          saving={saving}
          onClose={onModalClose}
          onSave={onSaveChurch}
          onChange={onDraftChange}
        />
      ) : null}

      {modal?.type === "view" ? (
        <ViewModal
          church={modal.church}
          onClose={onModalClose}
        />
      ) : null}
    </section>
  )
}

function UsersSection() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")

  return (
    <section className="space-y-7">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-500 to-green-600 p-6 text-white shadow-lg sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-green-300/20 blur-3xl" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-200/30 bg-white/[0.08] px-3 py-1.5 text-xs font-bold text-green-100">
            <span className="size-2 animate-pulse rounded-full bg-green-300" />
            User management
          </div>

          <h2 className="mt-5 font-sans text-3xl font-black leading-tight sm:text-5xl">
            Manage your members
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-green-100">
            Create, edit, and manage user accounts across your church network.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-green-100">
            <span className="rounded-lg bg-white/[0.12] px-3 py-2">
              {users.length} total users
            </span>
            <span className="rounded-lg bg-white/[0.12] px-3 py-2">
              Real-time sync
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-600">
              User database
            </p>
            <h2 className="mt-1 font-sans text-2xl font-black">
              Members list
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search members..."
                className="rounded-xl border border-slate-200 py-2.5 pl-9 pr-4 outline-none focus:border-green-400"
              />
            </label>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-green-600"
            >
              <Plus size={17} />
              Add user
            </button>
          </div>
        </div>

        <div className="py-16 text-center">
          <Users size={38} className="mx-auto text-slate-300" />
          <h3 className="mt-4 font-sans text-xl font-bold">
            Users feature coming soon
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            User management will be integrated soon. Connect your backend API to start managing members.
          </p>
        </div>
      </section>
    </section>
  )
}

export default function AdminPortal() {
  const navigate = useNavigate()
  const [authenticated, setAuthenticated] = useState(false)
  const [activeSection, setActiveSection] = useState("dashboard")
  const [churches, setChurches] = useState([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState("")
  const [notice, setNotice] = useState(null)
  const [modal, setModal] = useState(null)
  const [draft, setDraft] = useState(emptyChurch)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    setAuthenticated(sessionStorage.getItem(SESSION_KEY) === "true")
  }, [])

  const showNotice = useCallback((type, text) => {
    setNotice({ type, text })
    window.setTimeout(() => setNotice(null), 4500)
  }, [])

  const loadChurches = useCallback(async () => {
    setLoading(true)

    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error("Could not load churches from the API.")
      }

      const data = await response.json()
      setChurches(Array.isArray(data) ? data : data.churches || [])
    } catch (error) {
      showNotice("error", error.message)
    } finally {
      setLoading(false)
    }
  }, [showNotice])

  useEffect(() => {
    if (authenticated && activeSection === "churches") loadChurches()
  }, [authenticated, activeSection, loadChurches])

  function openAdd() {
    setDraft({ ...emptyChurch })
    setModal("add")
  }

  function openEdit(church) {
    setDraft({ ...emptyChurch, ...church })
    setModal("edit")
  }

  async function saveChurch(event) {
    event.preventDefault()
    setSaving(true)

    const editing = modal === "edit"
    const url = editing ? `${API_URL}/${draft.id}` : API_URL

    try {
      const response = await fetch(url, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({
          ...draft,
          address: draft.location || draft.address || null,
          serviceTime: draft.service || draft.serviceTime || null,
          coverImage: draft.image || draft.coverImage || null,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.error || `Could not ${editing ? "update" : "create"} church.`,
        )
      }

      setModal(null)
      await loadChurches()

      showNotice(
        "success",
        editing
          ? `${draft.name} was updated successfully.`
          : `${draft.name} was created successfully.`,
      )
    } catch (error) {
      showNotice("error", error.message)
    } finally {
      setSaving(false)
    }
  }

  async function deleteChurch(church) {
    if (!window.confirm(`Delete ${church.name}? This cannot be undone.`)) {
      return
    }

    setDeletingId(church.id)

    try {
      const response = await fetch(`${API_URL}/${church.id}`, {
        method: "DELETE",
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.error || "Could not delete church.")
      }

      setChurches((current) =>
        current.filter((item) => item.id !== church.id),
      )

      showNotice("success", `${church.name} was deleted successfully.`)
    } catch (error) {
      showNotice("error", error.message)
    } finally {
      setDeletingId(null)
    }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY)
    setAuthenticated(false)
    setChurches([])
  }

  if (!authenticated) {
    return <LoginGate onSuccess={() => setAuthenticated(true)} />
  }

  return (
    <main className="flex min-h-screen bg-[#f5f7fb] text-[#0b1b45]">
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        onLogout={logout}
      />

      {/* Main content */}
      <div className="w-full lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-xl sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                Admin panel
              </p>
              <h1 className="font-sans text-2xl font-black sm:text-3xl">
                {activeSection === "dashboard"
                  ? "Dashboard"
                  : activeSection === "churches"
                    ? "Churches"
                    : activeSection === "users"
                      ? "Users"
                      : activeSection === "analytics"
                        ? "Analytics"
                        : "Settings"}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => {
                logout()
                navigate("/")
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-amber-300 hover:bg-amber-50 sm:text-sm"
            >
              <ArrowLeft size={16} />
              Leave
            </button>
          </div>
        </header>

        {/* Notice */}
        <div className="mx-auto max-w-7xl space-y-7 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          <Notice notice={notice} />

          {/* Sections */}
          {activeSection === "dashboard" && (
            <DashboardSection churches={churches} />
          )}

          {activeSection === "churches" && (
            <ChurchesSection
              churches={churches}
              loading={loading}
              saving={saving}
              search={search}
              onSearchChange={setSearch}
              onAddClick={openAdd}
              onEditClick={openEdit}
              onDeleteClick={deleteChurch}
              onViewClick={(church) => setModal({ type: "view", church })}
              onRefresh={loadChurches}
              deletingId={deletingId}
              modal={modal}
              draft={draft}
              onModalClose={() => setModal(null)}
              onSaveChurch={saveChurch}
              onDraftChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  [event.target.name]: event.target.value,
                }))
              }
            />
          )}

          {activeSection === "users" && <UsersSection />}

          {activeSection === "analytics" && (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 shadow-sm text-center">
              <BarChart3 size={48} className="mx-auto text-slate-300" />
              <h3 className="mt-4 font-sans text-xl font-bold">
                Analytics coming soon
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Detailed analytics and reports will be available soon.
              </p>
            </div>
          )}

          {activeSection === "settings" && (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 shadow-sm text-center">
              <Settings size={48} className="mx-auto text-slate-300" />
              <h3 className="mt-4 font-sans text-xl font-bold">
                Settings coming soon
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Portal settings and preferences will be available soon.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}