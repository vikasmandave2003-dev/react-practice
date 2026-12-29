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
    tag: "LOOK 01 / 03",
    collection: "Evening Editorial",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85",
    quote:
      "Timeless silhouettes crafted to move effortlessly from day to night.",
    author: "Aarav Mehta",
    role: "Creative Director, VikasDev",
  },
  {
    tag: "LOOK 02 / 03",
    collection: "Modern Tailoring",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85",
    quote: "Minimal form, elevated fabrics, and confident everyday style.",
    author: "Priya Kapoor",
    role: "Head of Styling",
  },
  {
    tag: "LOOK 03 / 03",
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

  const [mode, setMode] = useState("signup");
  const [activeSlide, setActiveSlide] = useState(0);
  const [pauseSlide, setPauseSlide] = useState(false);

  const [obj, setObj] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errorObj, setErrorObj] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Lookbook auto slider
  useEffect(() => {
    if (pauseSlide) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % LOOKBOOK_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [pauseSlide]);

  // Cookie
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

  // Password strength
  const getPasswordStrength = (password) => {
    if (!password) {
      return { level: 0, label: "", color: "" };
    }

    let score = 0;

    if (password.length >= 6) score++;
    if (password.length >= 10) score++;

    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;

    if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1)
      return {
        level: 1,
        label: "Weak",
        color: "bg-red-500",
      };

    if (score === 2)
      return {
        level: 2,
        label: "Fair",
        color: "bg-amber-500",
      };

    if (score === 3)
      return {
        level: 3,
        label: "Good",
        color: "bg-[#A58A5A]",
      };

    return {
      level: 4,
      label: "Strong",
      color: "bg-emerald-600",
    };
  };

  const passwordStrength = getPasswordStrength(obj.password);

  // Field validation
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

  // Switch signup / signin
  const switchMode = (nextMode) => {
    if (nextMode === mode) return;

    setMode(nextMode);
    setErrorObj({});
  };

  // Input change
  const inputChange = (e) => {
    const { name, value } = e.target;

    const updatedObj = {
      ...obj,
      [name]: value,
    };

    setObj(updatedObj);

    const error = validateField(name, value, updatedObj, mode);

    setErrorObj((prev) => ({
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

  // Login / Signup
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
              mode,
            ),
          }
        : {
            email: validateField("email", obj.email, obj, mode),
            password: validateField("password", obj.password, obj, mode),
          };

    const filteredErrors = Object.fromEntries(
      Object.entries(errors).filter(([, msg]) => msg !== ""),
    );

    setErrorObj(filteredErrors);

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

  // Field valid check
  const isFieldValid = (name) => obj[name].trim() !== "" && !errorObj[name];

  // Input styling
  const inputClasses = (name, hasRightToggle = false) =>
    `w-full pl-11 ${
      hasRightToggle ? "pr-11" : "pr-10"
    } py-2.5 rounded-xl border text-[13px] text-[#302D27] placeholder:text-[#AAA59A] outline-none transition-all duration-200 ${
      errorObj[name]
        ? "border-red-300 bg-red-50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
        : isFieldValid(name)
          ? "border-[#B9A47A] bg-white focus:border-[#9C8050] focus:ring-4 focus:ring-[#9C8050]/10"
          : "border-[#E6E1D7] bg-white hover:border-[#B9A47A] focus:border-[#9C8050] focus:ring-4 focus:ring-[#9C8050]/10"
    }`;

  const currentSlide = LOOKBOOK_SLIDES[activeSlide];

  return (
    <div className="min-h-dvh lg:h-dvh w-full lg:overflow-hidden bg-[#F7F5F0] text-[#252525] grid lg:grid-cols-[46%_54%]">
      {/* LEFT FORM PANEL */}

      <div className="relative flex flex-col min-h-dvh lg:h-dvh lg:min-h-0 lg:overflow-hidden px-6 sm:px-10 lg:px-10 xl:px-16 py-5 bg-[#FAF9F6]">
        {/* BRAND HEADER */}

        <header className="flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-3 text-left group"
          >
            <span className="w-10 h-10 rounded-xl bg-[#252722] text-white font-serif italic text-xl flex items-center justify-center shadow-md group-hover:bg-[#9C8050] transition-colors">
              V
            </span>

            <span className="leading-none">
              <span className="block text-lg font-bold tracking-tight text-[#252722]">
                Vikas<span className="text-[#A58A5A]">Dev</span>
              </span>

              <span className="block text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A58A5A] mt-1.5">
                Fashion Studio
              </span>
            </span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-2 text-[10px] font-semibold text-[#858078] tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            SEASON 2026
          </span>
        </header>

        {/* CENTER FORM */}

        <main className="w-full max-w-[390px] mx-auto flex-1 min-h-0 flex flex-col justify-center py-3">
          {/* HEADING */}

          <div className="mb-4">
            <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#A58A5A]">
              WELCOME TO VIKASDEV
            </span>

            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#252722] mt-2">
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h1>

            <p className="text-[13px] text-[#858078] mt-1.5 leading-relaxed">
              {mode === "signup"
                ? "Enter your details to access your dashboard and curated collections."
                : "Sign in to continue to your dashboard and saved wardrobe."}
            </p>
          </div>

          {/* MODE SWITCH */}

          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#EEECE5] border border-[#E6E1D7] mb-4">
            <button
              type="button"
              onClick={() => switchMode("signup")}
              className={`py-2.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                mode === "signup"
                  ? "bg-[#292A25] text-white shadow-md"
                  : "text-[#858078] hover:text-[#292A25]"
              }`}
            >
              Create Account
            </button>

            <button
              type="button"
              onClick={() => switchMode("signin")}
              className={`py-2.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                mode === "signin"
                  ? "bg-[#292A25] text-white shadow-md"
                  : "text-[#858078] hover:text-[#292A25]"
              }`}
            >
              Sign In
            </button>
          </div>

          {/* FORM */}

          <form onSubmit={userLogin} noValidate className="space-y-2.5">
            {/* NAME */}

            {mode === "signup" && (
              <div>
                <label
                  htmlFor="login-name"
                  className="block text-[11px] font-semibold text-[#514D43] mb-1.5"
                >
                  Full Name
                </label>

                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A58A5A] pointer-events-none" />

                  <input
                    id="login-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={obj.name}
                    onChange={inputChange}
                    placeholder="Enter your full name"
                    className={inputClasses("name")}
                  />

                  {isFieldValid("name") && (
                    <CheckCircle2 className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" />
                  )}
                </div>

                {errorObj.name && (
                  <p className="flex items-center gap-1.5 text-red-600 text-[11px] mt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errorObj.name}
                  </p>
                )}
              </div>
            )}

            {/* EMAIL */}

            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] font-semibold text-[#514D43] mb-1.5"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A58A5A] pointer-events-none" />

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={obj.email}
                  onChange={inputChange}
                  placeholder="name@example.com"
                  className={inputClasses("email")}
                />

                {isFieldValid("email") && (
                  <CheckCircle2 className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" />
                )}
              </div>

              {errorObj.email && (
                <p className="flex items-center gap-1.5 text-red-600 text-[11px] mt-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errorObj.email}
                </p>
              )}
            </div>

            {/* PASSWORD */}

            <div>
              <label
                htmlFor="login-password"
                className="block text-[11px] font-semibold text-[#514D43] mb-1.5"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A58A5A] pointer-events-none" />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  value={obj.password}
                  onChange={inputChange}
                  placeholder={
                    mode === "signup"
                      ? "At least 6 characters"
                      : "Enter your password"
                  }
                  className={inputClasses("password", true)}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#A58A5A] hover:text-[#252722]"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* PASSWORD STRENGTH */}

              {mode === "signup" && obj.password && (
                <div className="mt-2 flex items-center gap-2.5">
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className={`h-1 rounded-full transition-colors duration-300 ${
                          bar <= passwordStrength.level
                            ? passwordStrength.color
                            : "bg-[#E6E1D7]"
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-[10px] font-semibold text-[#77736A] w-11 text-right">
                    {passwordStrength.label}
                  </span>
                </div>
              )}

              {errorObj.password && (
                <p className="flex items-center gap-1.5 text-red-600 text-[11px] mt-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errorObj.password}
                </p>
              )}
            </div>

            {/* CONFIRM PASSWORD */}

            {mode === "signup" && (
              <div>
                <label
                  htmlFor="login-confirm-password"
                  className="block text-[11px] font-semibold text-[#514D43] mb-1.5"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A58A5A] pointer-events-none" />

                  <input
                    id="login-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    autoComplete="new-password"
                    value={obj.confirmPassword}
                    onChange={inputChange}
                    placeholder="Re-enter your password"
                    className={inputClasses("confirmPassword", true)}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#A58A5A] hover:text-[#252722]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {errorObj.confirmPassword && (
                  <p className="flex items-center gap-1.5 text-red-600 text-[11px] mt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errorObj.confirmPassword}
                  </p>
                )}
              </div>
            )}

            {/* SUBMIT BUTTON */}

            <div className="pt-1">
              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#292A25] hover:bg-[#9C8050] active:scale-[0.99] text-white text-[13px] font-semibold shadow-lg shadow-[#292A25]/10 transition-all duration-300"
              >
                <span>{mode === "signup" ? "Create Account" : "Sign In"}</span>

                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </form>

          {/* SECURITY NOTE */}

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-[#858078]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A58A5A]" />

            <span>Protected session · Auto-expires after 30 minutes</span>
          </div>

          {/* SWITCH ACCOUNT */}

          <p className="text-center text-[11px] text-[#858078] mt-3 pt-3 border-t border-[#E6E1D7]">
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="font-bold text-[#9C8050] hover:text-[#292A25] hover:underline"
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
                  className="font-bold text-[#9C8050] hover:text-[#292A25] hover:underline"
                >
                  Create an account
                </button>
              </>
            )}
          </p>
        </main>

        {/* FOOTER */}

        <footer className="flex items-center justify-between gap-2 text-[9px] text-[#A7A39A] shrink-0">
          <p>© 2026 VikasDev Studio. All rights reserved.</p>

          <div className="hidden sm:flex items-center gap-3">
            <span>Privacy</span>
            <span>·</span>
            <span>Terms</span>
          </div>
        </footer>
      </div>

      {/* RIGHT LOOKBOOK PANEL */}

      <aside
        className="relative hidden lg:flex flex-col justify-between h-dvh min-h-0 bg-[#252722] overflow-hidden p-10 xl:p-14"
        onMouseEnter={() => setPauseSlide(true)}
        onMouseLeave={() => setPauseSlide(false)}
      >
        {/* BACKGROUND SLIDES */}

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

        {/* OVERLAY */}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171813]/95 via-[#252722]/25 to-[#252722]/10"
        />

        {/* TOP CONTENT */}

        <div className="relative z-10 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-[10px] font-medium tracking-[0.18em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D5B77A]" />

            {currentSlide.collection}
          </span>

          <span className="text-[10px] font-medium tracking-[0.22em] text-white/75 uppercase">
            {currentSlide.tag}
          </span>
        </div>

        {/* BOTTOM EDITORIAL CONTENT */}

        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-1.5 mb-5 text-[#D5B77A]">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="w-3.5 h-3.5 fill-current" />
            ))}

            <span className="text-xs text-white/80 font-medium ml-2">
              4.9 / 5 from 2,400+ shoppers
            </span>
          </div>

          <blockquote className="font-serif italic text-3xl xl:text-[38px] leading-[1.25] text-white font-normal">
            &ldquo;{currentSlide.quote}&rdquo;
          </blockquote>

          <div className="mt-7 flex items-center justify-between border-t border-white/20 pt-6">
            <div>
              <p className="text-sm font-semibold text-white">
                {currentSlide.author}
              </p>

              <p className="text-xs text-white/70 mt-1">{currentSlide.role}</p>
            </div>

            {/* SLIDER CONTROLS */}

            <div className="flex items-center gap-2">
              {LOOKBOOK_SLIDES.map((slide, idx) => (
                <button
                  key={slide.tag}
                  type="button"
                  aria-label={`View ${slide.collection}`}
                  aria-pressed={idx === activeSlide}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? "w-9 bg-[#D5B77A]"
                      : "w-3 bg-white/40 hover:bg-white/70"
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
