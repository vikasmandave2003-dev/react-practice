import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Star,
  User,
} from "lucide-react";
import { useCookies } from "react-cookie";

const LOOKBOOK_SLIDES = [
  {
    tag: "Look 01 / 03",
    collection: "Evening Editorial",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85",
    quote: "Timeless silhouettes crafted to move effortlessly from day to night.",
    author: "Aarav Mehta",
    role: "Creative Director, VikasDev",
  },
  {
    tag: "Look 02 / 03",
    collection: "Modern Tailoring",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85",
    quote: "Minimal form, elevated fabrics, and confident everyday style.",
    author: "Priya Kapoor",
    role: "Head of Styling",
  },
  {
    tag: "Look 03 / 03",
    collection: "Signature Season",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1400&q=85",
    quote: "Every piece in our studio edit is curated for lasting quality.",
    author: "Rohan Desai",
    role: "Fashion Curator",
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [, setCookie] = useCookies(["name", "expiresAt"]);

  const [mode, setMode] = useState("signup"); // "signup" | "signin"
  const [activeSlide, setActiveSlide] = useState(0);
  const [pauseSlide, setPauseSlide] = useState(false);

  const [obj, setobj] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errorObj, seterrorObj] = useState({});
  const [showPassword, setshowPassword] = useState(false);
  const [showConfirmPassword, setshowConfirmPassword] = useState(false);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Subtle auto-advance for the editorial lookbook panel
  useEffect(() => {
    if (pauseSlide) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % LOOKBOOK_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [pauseSlide]);

  const setUserCookies = (displayName) => {
    const expiresAt = Date.now() + 30 * 60 * 1000;
    setCookie("name", displayName, {
      path: "/",
      maxAge: 1800,
    });
    setCookie("expiresAt", expiresAt, {
      path: "/",
      maxAge: 1800,
    });
  };

  const getPasswordStrength = (password) => {
    if (!password) return { level: 0, label: "", color: "" };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
    if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 1) return { level: 1, label: "Weak", color: "bg-red-500" };
    if (score === 2) return { level: 2, label: "Fair", color: "bg-amber-500" };
    if (score === 3) return { level: 3, label: "Good", color: "bg-slate-700" };
    return { level: 4, label: "Strong", color: "bg-emerald-600" };
  };

  const passwordStrength = getPasswordStrength(obj.password);

  const validateField = (name, value, currentObj, currentMode = mode) => {
    if (name === "name" && currentMode === "signup") {
      if (value.trim() === "") return "Name is required";
      if (value.trim().length < 3) return "Name must be at least 3 characters";
      if (!/^[A-Za-z ]+$/.test(value.trim()))
        return "Only alphabets and spaces are allowed.";
    }
    if (name === "email") {
      if (value.trim() === "") return "Email is required";
      if (!emailPattern.test(value)) return "Enter a valid email address";
    }
    if (name === "password") {
      if (value === "") return "Password is required";
      if (value.length < 6) return "Password must be at least 6 characters";
    }
    if (name === "confirmPassword" && currentMode === "signup") {
      if (value === "") return "Confirm password is required";
      if (value !== currentObj.password) return "Passwords do not match";
    }
    return "";
  };

  const switchMode = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    seterrorObj({});
  };

  const inputchange = (e) => {
    const { name, value } = e.target;
    const updatedObj = { ...obj, [name]: value };
    setobj(updatedObj);

    const error = validateField(name, value, updatedObj, mode);

    seterrorObj((prev) => ({
      ...prev,
      [name]: error,
      ...(mode === "signup" && name === "password" && updatedObj.confirmPassword
        ? {
            confirmPassword:
              updatedObj.confirmPassword === value
                ? ""
                : "Passwords do not match",
          }
        : {}),
    }));
  };

  const userLogin = (e) => {
    e.preventDefault();
    const errors =
      mode === "signup"
        ? {
            name: validateField("name", obj.name, obj, mode),
            email: validateField("email", obj.email, obj, mode),
            password: validateField("password", obj.password, obj, mode),
            confirmPassword: validateField(
              "confirmPassword",
              obj.confirmPassword,
              obj,
              mode
            ),
          }
        : {
            email: validateField("email", obj.email, obj, mode),
            password: validateField("password", obj.password, obj, mode),
          };

    const filteredErrors = Object.fromEntries(
      Object.entries(errors).filter(([, msg]) => msg !== "")
    );

    seterrorObj(filteredErrors);

    if (Object.keys(filteredErrors).length === 0) {
      const displayName =
        mode === "signup"
          ? obj.name.trim()
          : obj.email
              .split("@")[0]
              .replace(/[._-]+/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());
      setUserCookies(displayName);
      navigate("/Dashboard");
    }
  };

  const isFieldValid = (name) => obj[name].trim() !== "" && !errorObj[name];

  const inputClasses = (name, hasRightToggle = false) =>
    `w-full pl-11 ${hasRightToggle ? "pr-11" : "pr-10"} py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 ${
      errorObj[name]
        ? "border-red-300 bg-red-50/40 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
        : isFieldValid(name)
          ? "border-emerald-300 bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
          : "border-slate-200 bg-slate-50/60 hover:border-slate-300 focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
    }`;

  const currentSlide = LOOKBOOK_SLIDES[activeSlide];

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 grid lg:grid-cols-[48%_52%]">
      {/* Left: Crisp Minimal Auth Panel */}
      <div className="relative flex flex-col justify-between min-h-screen px-6 sm:px-10 lg:px-14 py-7 lg:py-9 lg:border-r lg:border-slate-100">
        {/* Brand Header */}
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <span className="w-9 h-9 rounded-xl bg-slate-950 text-white font-serif italic text-lg flex items-center justify-center shadow-sm group-hover:bg-slate-800 transition-colors">
              V
            </span>
            <span className="leading-none">
              <span className="block text-base font-bold tracking-tight text-slate-950">
                Vikas<span className="text-slate-400 font-medium">Dev</span>
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.26em] text-slate-400 mt-1">
                Fashion Studio
              </span>
            </span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Season 2026
          </span>
        </header>

        {/* Centered Form */}
        <main className="w-full max-w-[400px] mx-auto my-8 lg:my-6">
          {/* Heading */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-950">
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h1>
            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
              {mode === "signup"
                ? "Enter your details to access your dashboard and curated collections."
                : "Sign in to continue to your dashboard and saved wardrobe."}
            </p>
          </div>

          {/* Segmented Mode Switcher */}
          <div
            className="grid grid-cols-2 p-1 rounded-xl bg-slate-100/90 border border-slate-200/70 mb-6"
            role="tablist"
            aria-label="Authentication mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              onClick={() => switchMode("signup")}
              className={`py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                mode === "signup"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signin"}
              onClick={() => switchMode("signin")}
              className={`py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                mode === "signin"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Sign In
            </button>
          </div>

          <form onSubmit={userLogin} noValidate className="space-y-4">
            {/* Full Name (Sign Up only) */}
            {mode === "signup" && (
              <div>
                <label
                  htmlFor="login-name"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Full name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    id="login-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={obj.name}
                    onChange={inputchange}
                    placeholder="Vikas Sharma"
                    className={inputClasses("name")}
                  />
                  {isFieldValid("name") && (
                    <CheckCircle2 className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" />
                  )}
                </div>
                {errorObj.name && (
                  <p className="flex items-center gap-1.5 text-red-600 text-xs mt-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorObj.name}</span>
                  </p>
                )}
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={obj.email}
                  onChange={inputchange}
                  placeholder="name@example.com"
                  className={inputClasses("email")}
                />
                {isFieldValid("email") && (
                  <CheckCircle2 className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" />
                )}
              </div>
              {errorObj.email && (
                <p className="flex items-center gap-1.5 text-red-600 text-xs mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorObj.email}</span>
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  value={obj.password}
                  onChange={inputchange}
                  placeholder={
                    mode === "signup"
                      ? "At least 6 characters"
                      : "Enter your password"
                  }
                  className={inputClasses("password", true)}
                />
                <button
                  type="button"
                  onClick={() => setshowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Password Strength Meter (Sign Up only) */}
              {mode === "signup" && obj.password && (
                <div className="mt-2 flex items-center gap-2.5">
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className={`h-1 rounded-full transition-colors duration-300 ${
                          bar <= passwordStrength.level
                            ? passwordStrength.color
                            : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 w-11 text-right">
                    {passwordStrength.label}
                  </span>
                </div>
              )}

              {errorObj.password && (
                <p className="flex items-center gap-1.5 text-red-600 text-xs mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorObj.password}</span>
                </p>
              )}
            </div>

            {/* Confirm Password (Sign Up only) */}
            {mode === "signup" && (
              <div>
                <label
                  htmlFor="login-confirm-password"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    id="login-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    autoComplete="new-password"
                    value={obj.confirmPassword}
                    onChange={inputchange}
                    placeholder="Re-enter your password"
                    className={inputClasses("confirmPassword", true)}
                  />
                  <button
                    type="button"
                    onClick={() => setshowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errorObj.confirmPassword && (
                  <p className="flex items-center gap-1.5 text-red-600 text-xs mt-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorObj.confirmPassword}</span>
                  </p>
                )}
              </div>
            )}

            {/* Primary CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-slate-950 hover:bg-slate-800 active:scale-[0.99] text-white text-sm font-semibold shadow-sm transition-all duration-200 cursor-pointer"
              >
                <span>
                  {mode === "signup" ? "Create Account" : "Sign In"}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>
            </div>
          </form>

          {/* Session Security Note */}
          <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Protected session · Auto-expires after 30 minutes</span>
          </div>

          {/* Switch Link */}
          <p className="text-center text-xs text-slate-500 mt-6 pt-5 border-t border-slate-100">
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="font-semibold text-slate-950 hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                New to VikasDev?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className="font-semibold text-slate-950 hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              </>
            )}
          </p>
        </main>

        {/* Minimal Footer */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <p>© 2026 VikasDev Studio. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Privacy</span>
            <span className="text-slate-300">·</span>
            <span>Terms</span>
          </div>
        </footer>
      </div>

      {/* Right: Full-Bleed Editorial Lookbook Panel */}
      <aside
        className="relative hidden lg:flex flex-col justify-between min-h-screen bg-slate-950 overflow-hidden p-12"
        onMouseEnter={() => setPauseSlide(true)}
        onMouseLeave={() => setPauseSlide(false)}
      >
        {/* Crossfading Background Images */}
        {LOOKBOOK_SLIDES.map((slide, idx) => (
          <img
            key={slide.image}
            src={slide.image}
            alt={slide.collection}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-1000 ease-out ${
              idx === activeSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          />
        ))}

        {/* Refined Editorial Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-slate-950/30"
        />

        {/* Top Editorial Meta */}
        <div className="relative z-10 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase">
            {currentSlide.collection}
          </span>
          <span className="text-[11px] font-medium tracking-[0.22em] text-white/75 uppercase">
            {currentSlide.tag}
          </span>
        </div>

        {/* Bottom Editorial Quote & Progress Bars */}
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-1 mb-4 text-amber-300">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="w-3.5 h-3.5 fill-current" />
            ))}
            <span className="text-xs text-white/80 font-medium ml-2">
              4.9 / 5 from 2,400+ shoppers
            </span>
          </div>

          <blockquote className="font-serif italic text-3xl xl:text-[34px] leading-[1.25] text-white font-normal">
            &ldquo;{currentSlide.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
            <div>
              <p className="text-sm font-semibold text-white">
                {currentSlide.author}
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                {currentSlide.role}
              </p>
            </div>

            {/* Interactive Slide Bars */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Lookbook slides"
            >
              {LOOKBOOK_SLIDES.map((slide, idx) => (
                <button
                  key={slide.tag}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`View ${slide.collection}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? "w-8 bg-white"
                      : "w-3 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
