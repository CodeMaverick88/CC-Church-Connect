import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Church,
  Eye,
  EyeOff,
  Heart,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
  Calendar,
  Users,
  Sparkles,
  ShieldCheck,
} from "lucide-react"

const API_URL = "http://localhost:5000/api"

export default function GetStarted() {
  const navigate = useNavigate()

  /* =========================
     BACKGROUND CAROUSEL
  ========================= */

  const backgroundImages = [
    "/cross 2.jpg",
    "/church of latter day saints.jpg",
    "/church interior 3.jpeg",
    "/hands lifted 1.jpg",
    "/cross 1.jpg",
    "/church interior 4.jpg",
  ]

  const [backgroundIndex, setBackgroundIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setBackgroundIndex((current) => {
        return (current + 1) % backgroundImages.length
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const [stage, setStage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  })

  const [verificationCode, setVerificationCode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ])

  const [profile, setProfile] = useState({
    dateOfBirth: "",
    gender: "",
    address: "",
  })

  const [churches, setChurches] = useState([])
  const [selectedChurch, setSelectedChurch] = useState(null)
  const [churchSearch, setChurchSearch] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(
    localStorage.getItem("cc-auth-token") || ""
  )

  function updateForm(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  function updateProfile(event) {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    })
  }

  function clearMessages() {
    setError("")
    setSuccess("")
  }

  /* =========================
     REGISTER
  ========================= */

  async function handleRegister(event) {
    event.preventDefault()
    clearMessages()

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.")
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to create account")
      }

      setUser(data.user)
      setSuccess("Verification code sent to your email.")
      setStage(2)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  /* =========================
     VERIFY EMAIL
  ========================= */

  async function handleVerify() {
    clearMessages()

    const code = verificationCode.join("")

    if (code.length !== 6) {
      setError("Please enter the complete 6-digit verification code.")
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/verify-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          code,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Verification failed")
      }

      setUser(data.user)

      if (data.token) {
        localStorage.setItem("cc-auth-token", data.token)
        setToken(data.token)
      }

      setSuccess("Email verified successfully!")
      setStage(3)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  /* =========================
     VERIFICATION INPUT
  ========================= */

  function handleCodeChange(index, value) {
    const cleanValue = value.replace(/\D/g, "").slice(-1)

    const newCode = [...verificationCode]
    newCode[index] = cleanValue

    setVerificationCode(newCode)

    if (cleanValue && index < 5) {
      const nextInput = document.getElementById(
        `verification-${index + 1}`
      )

      if (nextInput) {
        nextInput.focus()
      }
    }
  }

  function handleCodeKeyDown(index, event) {
    if (
      event.key === "Backspace" &&
      !verificationCode[index] &&
      index > 0
    ) {
      const previousInput = document.getElementById(
        `verification-${index - 1}`
      )

      if (previousInput) {
        previousInput.focus()
      }
    }
  }

  /* =========================
     LOAD CHURCHES
  ========================= */

  useEffect(() => {
    if (stage !== 4) return

    async function loadChurches() {
      try {
        const response = await fetch(`${API_URL}/churches`)
        const data = await response.json()

        if (response.ok) {
          setChurches(data)
        }
      } catch (err) {
        console.error("Failed to load churches:", err)
      }
    }

    loadChurches()
  }, [stage])

  /* =========================
     SAVE PROFILE
  ========================= */

  async function saveProfile() {
    clearMessages()
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to save profile")
      }

      setUser(data.user)
      setStage(4)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  /* =========================
     SELECT CHURCH
  ========================= */

  async function joinChurch() {
    if (!selectedChurch) {
      setError("Please select a church first.")
      return
    }

    clearMessages()
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/select-church`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          churchId: selectedChurch.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to join church")
      }

      setUser(data.user)
      setStage(5)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filteredChurches = churches.filter((church) => {
    const search = churchSearch.toLowerCase()

    return (
      church.name?.toLowerCase().includes(search) ||
      church.town?.toLowerCase().includes(search) ||
      church.county?.toLowerCase().includes(search) ||
      church.address?.toLowerCase().includes(search)
    )
  })

  function goBack() {
    clearMessages()

    if (stage === 1) {
      navigate("/")
      return
    }

    if (stage === 2) {
      setStage(1)
      return
    }

    if (stage === 3) {
      setStage(2)
      return
    }

    if (stage === 4) {
      setStage(3)
      return
    }
  }

  const progressStages = [
    { number: 1, label: "Account" },
    { number: 2, label: "Verify" },
    { number: 3, label: "Personal" },
    { number: 4, label: "Church" },
    { number: 5, label: "Finish" },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071A2B]">

      {/* =====================================================
          CONTINUOUS BACKGROUND IMAGE CAROUSEL
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {backgroundImages.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              index === backgroundIndex
                ? "opacity-100"
                : "opacity-0"
            }`}
          >
            <img
              src={image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#071A2B]/65" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#071A2B]/90 via-[#071A2B]/45 to-[#071A2B]/85" />

        {/* Gold atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(244,199,102,0.16),transparent_32%),radial-gradient(circle_at_80%_80%,rgba(217,164,65,0.14),transparent_35%)]" />

        {/* Soft glow */}
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#D9A441]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#D9A441]/10 blur-3xl" />

        {/* Floating light particles */}
        <div className="absolute left-[15%] top-[20%] h-2 w-2 animate-ping rounded-full bg-[#F4C766]" />

        <div className="absolute right-[20%] top-[35%] h-2 w-2 animate-ping rounded-full bg-[#F4C766] [animation-delay:700ms]" />

        <div className="absolute bottom-[25%] left-[30%] h-2 w-2 animate-ping rounded-full bg-[#F4C766] [animation-delay:1200ms]" />

      </div>

      {/* =====================================================
          PAGE CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-8 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">

          <button
            onClick={goBack}
            className="group flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-[#F4C766]"
          >
            <ArrowLeft
              size={18}
              className="transition group-hover:-translate-x-1"
            />
            Back
          </button>

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F4C766]/40 bg-[#D9A441]/10 shadow-lg shadow-[#D9A441]/10">
              <Church
                size={24}
                className="text-[#F4C766]"
              />
            </div>

            <div>
              <div className="text-xl font-black tracking-tight text-white">
                Church<span className="text-[#F4C766]">OS</span>
              </div>

              <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
                Connect • Grow • Serve
              </div>
            </div>

          </div>
        </div>

        {/* Progress */}
        <div className="mx-auto mb-8 w-full max-w-3xl">

          <div className="flex items-center justify-between">

            {progressStages.map((item, index) => {

              const completed = stage > item.number
              const active = stage === item.number

              return (
                <div
                  key={item.number}
                  className="flex flex-1 items-center"
                >

                  <div className="flex flex-col items-center">

                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-black transition-all duration-500 ${
                        completed
                          ? "border-[#F4C766] bg-[#F4C766] text-[#071A2B] shadow-lg shadow-[#F4C766]/20"
                          : active
                          ? "border-[#F4C766] bg-[#D9A441]/20 text-[#F4C766] shadow-lg shadow-[#F4C766]/20"
                          : "border-white/20 bg-white/5 text-white/40"
                      }`}
                    >
                      {completed ? (
                        <Check size={18} />
                      ) : (
                        item.number
                      )}
                    </div>

                    <span
                      className={`mt-2 hidden text-[10px] font-bold uppercase tracking-wider sm:block ${
                        active || completed
                          ? "text-[#F4C766]"
                          : "text-white/35"
                      }`}
                    >
                      {item.label}
                    </span>

                  </div>

                  {index < progressStages.length - 1 && (
                    <div className="mx-2 mt-[-18px] h-[2px] flex-1 overflow-hidden bg-white/10 sm:mt-[-4px]">

                      <div
                        className={`h-full transition-all duration-700 ${
                          stage > item.number
                            ? "w-full bg-[#F4C766]"
                            : "w-0"
                        }`}
                      />

                    </div>
                  )}

                </div>
              )
            })}

          </div>
        </div>

        {/* Main Card */}
        <div className="mx-auto flex w-full max-w-3xl flex-1 items-start justify-center pb-16">

          <div className="w-full overflow-hidden rounded-[2rem] border border-white/20 bg-white/95 shadow-2xl shadow-black/40 backdrop-blur-xl">

            {/* =========================
                STAGE 1
            ========================= */}

            {stage === 1 && (
              <div className="animate-[fadeIn_0.5s_ease-out] p-7 sm:p-10">

                <div className="mb-8 text-center">

                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#071A2B] shadow-xl">
                    <Sparkles
                      size={28}
                      className="text-[#F4C766]"
                    />
                  </div>

                  <p className="text-xs font-black uppercase tracking-[0.25em] text-[#D9A441]">
                    Create your account
                  </p>

                  <h1 className="mt-2 text-3xl font-black text-[#071A2B] sm:text-4xl">
                    Welcome to Church
                    <span className="text-[#D9A441]">OS</span>
                  </h1>

                  <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
                    One platform to connect with your church,
                    discover events, grow your faith, and serve your
                    community.
                  </p>

                </div>

                <form
                  onSubmit={handleRegister}
                  className="space-y-5"
                >

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Full Name
                    </label>

                    <div className="relative">

                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="name"
                        value={form.name}
                        onChange={updateForm}
                        required
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                      />

                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Email Address
                    </label>

                    <div className="relative">

                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={updateForm}
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                      />

                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Phone Number
                    </label>

                    <div className="relative">

                      <Phone
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="phone"
                        value={form.phone}
                        onChange={updateForm}
                        placeholder="+254 712 345 678"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                      />

                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Password
                    </label>

                    <div className="relative">

                      <Lock
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={form.password}
                        onChange={updateForm}
                        required
                        minLength={8}
                        placeholder="Minimum 8 characters"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-12 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#D9A441]"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>

                    </div>
                  </div>

                  <Message
                    error={error}
                    success={success}
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#071A2B] px-6 py-4 font-black text-white shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-[#D9A441] hover:text-[#071A2B] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <Spinner />
                    ) : (
                      <>
                        Create Account
                        <ArrowRight
                          size={18}
                          className="transition group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>

                </form>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                  <ShieldCheck size={14} />
                  Your information is securely protected.
                </div>

                <p className="mt-5 text-center text-sm text-slate-500">
                  Already have an account?{" "}
                  <button
                    onClick={() => navigate("/login")}
                    className="font-bold text-[#D9A441] hover:underline"
                  >
                    Login
                  </button>
                </p>

              </div>
            )}

            {/* =========================
                STAGE 2
            ========================= */}

            {stage === 2 && (
              <div className="animate-[fadeIn_0.5s_ease-out] p-7 text-center sm:p-12">

                <div className="mx-auto mb-6 flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-[#D9A441]/15">

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4C766] shadow-xl shadow-[#D9A441]/20">

                    <Mail
                      size={28}
                      className="text-[#071A2B]"
                    />

                  </div>

                </div>

                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#D9A441]">
                  Step 2
                </p>

                <h1 className="mt-2 text-3xl font-black text-[#071A2B]">
                  Verify Your Email
                </h1>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                  We've sent a 6-digit verification code to
                </p>

                <p className="mt-1 font-black text-[#071A2B]">
                  {form.email}
                </p>

                <div className="mt-8 flex justify-center gap-2 sm:gap-3">

                  {verificationCode.map((digit, index) => (
                    <input
                      key={index}
                      id={`verification-${index}`}
                      value={digit}
                      onChange={(event) =>
                        handleCodeChange(
                          index,
                          event.target.value
                        )
                      }
                      onKeyDown={(event) =>
                        handleCodeKeyDown(index, event)
                      }
                      inputMode="numeric"
                      maxLength={1}
                      className="h-14 w-11 rounded-xl border-2 border-slate-200 bg-slate-50 text-center text-xl font-black text-[#071A2B] outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10 sm:h-16 sm:w-14"
                    />
                  ))}

                </div>

                <Message
                  error={error}
                  success={success}
                />

                <button
                  onClick={handleVerify}
                  disabled={loading}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#071A2B] px-6 py-4 font-black text-white transition duration-300 hover:bg-[#D9A441] hover:text-[#071A2B] disabled:opacity-60"
                >
                  {loading ? (
                    <Spinner />
                  ) : (
                    <>
                      Verify Email
                      <Check size={18} />
                    </>
                  )}
                </button>

                <p className="mt-6 text-sm text-slate-500">
                  Didn't receive the code?{" "}
                  <button
                    type="button"
                    className="font-bold text-[#D9A441] hover:underline"
                  >
                    Resend Code
                  </button>
                </p>

              </div>
            )}

            {/* =========================
                STAGE 3
            ========================= */}

            {stage === 3 && (
              <div className="animate-[fadeIn_0.5s_ease-out] p-7 sm:p-10">

                <div className="mb-8">

                  <p className="text-xs font-black uppercase tracking-[0.25em] text-[#D9A441]">
                    Step 3 • Personal
                  </p>

                  <h1 className="mt-2 text-3xl font-black text-[#071A2B]">
                    Tell Us About Yourself
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    This helps us personalize your ChurchOS
                    experience.
                  </p>

                </div>

                <div className="space-y-5">

                  <div>

                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                      <Calendar size={16} />
                      Date of Birth
                    </label>

                    <input
                      type="date"
                      name="dateOfBirth"
                      value={profile.dateOfBirth}
                      onChange={updateProfile}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                    />

                  </div>

                  <div>

                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                      <Users size={16} />
                      Gender
                    </label>

                    <select
                      name="gender"
                      value={profile.gender}
                      onChange={updateProfile}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                    >
                      <option value="">
                        Select gender
                      </option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Prefer not to say">
                        Prefer not to say
                      </option>
                    </select>

                  </div>

                  <div>

                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                      <MapPin size={16} />
                      Address

                      <span className="font-normal text-slate-400">
                        (Optional)
                      </span>
                    </label>

                    <input
                      name="address"
                      value={profile.address}
                      onChange={updateProfile}
                      placeholder="Nairobi, Kenya"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                    />

                  </div>

                  <Message
                    error={error}
                    success={success}
                  />

                  <button
                    onClick={saveProfile}
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#071A2B] px-6 py-4 font-black text-white transition duration-300 hover:bg-[#D9A441] hover:text-[#071A2B] disabled:opacity-60"
                  >
                    {loading ? (
                      <Spinner />
                    ) : (
                      <>
                        Continue
                        <ArrowRight
                          size={18}
                          className="transition group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setStage(4)}
                    className="w-full text-sm font-bold text-slate-400 transition hover:text-[#D9A441]"
                  >
                    Skip for now
                  </button>

                </div>

              </div>
            )}

            {/* =========================
                STAGE 4
            ========================= */}

            {stage === 4 && (
              <div className="animate-[fadeIn_0.5s_ease-out] p-7 sm:p-10">

                <div className="mb-7">

                  <p className="text-xs font-black uppercase tracking-[0.25em] text-[#D9A441]">
                    Step 4 • Church
                  </p>

                  <h1 className="mt-2 text-3xl font-black text-[#071A2B]">
                    Choose Your Church
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Find your church and become part of its
                    community.
                  </p>

                </div>

                <div className="relative mb-5">

                  <Church
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    value={churchSearch}
                    onChange={(event) =>
                      setChurchSearch(event.target.value)
                    }
                    placeholder="Search church, town or county..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 outline-none transition focus:border-[#D9A441] focus:bg-white focus:ring-4 focus:ring-[#D9A441]/10"
                  />

                </div>

                <div className="max-h-[390px] space-y-3 overflow-y-auto pr-1">

                  {filteredChurches.length === 0 ? (

                    <div className="rounded-2xl border border-dashed border-slate-200 p-10 text-center">

                      <Church
                        size={36}
                        className="mx-auto text-slate-300"
                      />

                      <p className="mt-3 font-bold text-slate-600">
                        No churches found
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        Try another search.
                      </p>

                    </div>

                  ) : (

                    filteredChurches.map((church) => {

                      const selected =
                        selectedChurch?.id === church.id

                      return (
                        <button
                          key={church.id}
                          type="button"
                          onClick={() =>
                            setSelectedChurch(church)
                          }
                          className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 ${
                            selected
                              ? "border-[#D9A441] bg-[#F4C766]/10 shadow-lg shadow-[#D9A441]/10"
                              : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-[#D9A441]/50 hover:shadow-md"
                          }`}
                        >

                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">

                            {church.coverImage ||
                            church.logo ? (

                              <img
                                src={
                                  church.coverImage ||
                                  church.logo
                                }
                                alt={church.name}
                                className="h-full w-full object-cover"
                              />

                            ) : (

                              <div className="flex h-full w-full items-center justify-center bg-[#071A2B]">

                                <Church
                                  size={26}
                                  className="text-[#F4C766]"
                                />

                              </div>

                            )}

                          </div>

                          <div className="min-w-0 flex-1">

                            <h3 className="truncate font-black text-[#071A2B]">
                              {church.name}
                            </h3>

                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">

                              <MapPin size={13} />

                              {church.town ||
                                church.address ||
                                "Location available"}

                              {church.county
                                ? `, ${church.county}`
                                : ""}

                            </p>

                            {church.serviceTime && (
                              <p className="mt-1 text-xs text-slate-400">
                                {church.serviceTime}
                              </p>
                            )}

                          </div>

                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition ${
                              selected
                                ? "border-[#D9A441] bg-[#D9A441] text-[#071A2B]"
                                : "border-slate-200 text-transparent group-hover:border-[#D9A441]"
                            }`}
                          >
                            <Check size={16} />
                          </div>

                        </button>
                      )
                    })
                  )}

                </div>

                <Message
                  error={error}
                  success={success}
                />

                <button
                  onClick={joinChurch}
                  disabled={!selectedChurch || loading}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#071A2B] px-6 py-4 font-black text-white transition duration-300 hover:bg-[#D9A441] hover:text-[#071A2B] disabled:cursor-not-allowed disabled:opacity-40"
                >

                  {loading ? (
                    <Spinner />
                  ) : (
                    <>
                      Join{" "}
                      {selectedChurch
                        ? selectedChurch.name
                        : "Church"}

                      <ArrowRight size={18} />
                    </>
                  )}

                </button>

              </div>
            )}

            {/* =========================
                STAGE 5
            ========================= */}

            {stage === 5 && (
              <div className="relative overflow-hidden px-7 py-14 text-center sm:px-12 sm:py-20">

                <div className="pointer-events-none absolute inset-0">

                  <div className="absolute left-[15%] top-[20%] h-3 w-3 animate-bounce rounded-sm bg-[#F4C766]" />

                  <div className="absolute right-[18%] top-[25%] h-3 w-3 animate-bounce rounded-sm bg-[#D9A441] [animation-delay:300ms]" />

                  <div className="absolute bottom-[25%] left-[25%] h-3 w-3 animate-bounce rounded-sm bg-[#071A2B] [animation-delay:500ms]" />

                  <div className="absolute bottom-[20%] right-[25%] h-2 w-2 animate-bounce rounded-full bg-[#F4C766] [animation-delay:800ms]" />

                </div>

                <div className="relative z-10">

                  <div className="mx-auto flex h-24 w-24 animate-[scaleIn_0.6s_ease-out] items-center justify-center rounded-full bg-emerald-100">

                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 shadow-xl shadow-emerald-500/20">

                      <CheckCircle2
                        size={38}
                        className="text-white"
                      />

                    </div>

                  </div>

                  <p className="mt-8 text-xs font-black uppercase tracking-[0.25em] text-[#D9A441]">
                    You're all set
                  </p>

                  <h1 className="mt-2 text-3xl font-black text-[#071A2B] sm:text-4xl">
                    Welcome
                    {user?.name ? `, ${user.name}` : ""}!
                  </h1>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                    Your account is ready. You are now part of
                    your church community.
                  </p>

                  {selectedChurch && (
                    <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#D9A441]/30 bg-[#F4C766]/10 p-5">

                      <Church
                        size={26}
                        className="mx-auto text-[#D9A441]"
                      />

                      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Your Church
                      </p>

                      <p className="mt-1 font-black text-[#071A2B]">
                        {selectedChurch.name}
                      </p>

                    </div>
                  )}

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">

                    <button
                      onClick={() => selectedChurch?.id && navigate(`/church/${selectedChurch.id}`)}
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#071A2B] px-6 py-4 font-black text-white transition hover:bg-[#D9A441] hover:text-[#071A2B]"
                    >
                      Go to Dashboard
                      <ArrowRight size={18} />
                    </button>

                    <button
                      onClick={() => navigate("/find-a-church")}
                      className="flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 px-6 py-4 font-black text-[#071A2B] transition hover:border-[#D9A441] hover:text-[#D9A441]"
                    >
                      Explore Churches
                    </button>

                  </div>

                  <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">

                    <Heart
                      size={14}
                      className="text-[#D9A441]"
                    />

                    Connect • Grow • Serve

                  </div>

                </div>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* =====================================================
          CAROUSEL INDICATORS
      ====================================================== */}

      <div className="pointer-events-none absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">

        {backgroundImages.map((_, index) => (
          <div
            key={index}
            className={`h-1.5 rounded-full transition-all duration-700 ${
              index === backgroundIndex
                ? "w-8 bg-[#F4C766] shadow-lg shadow-[#F4C766]/40"
                : "w-1.5 bg-white/40"
            }`}
          />
        ))}

      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.7);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>

    </main>
  )
}

/* =========================
   MESSAGE
========================= */

function Message({ error, success }) {
  if (!error && !success) return null

  if (error) {
    return (
      <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm font-semibold text-red-700">
        {error}
      </div>
    )
  }

  return (
    <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
      <CheckCircle2 size={17} />
      {success}
    </div>
  )
}

/* =========================
   SPINNER
========================= */

function Spinner() {
  return (
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
  )
}