import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { motion, AnimatePresence } from "motion/react";

import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  User,
} from "lucide-react";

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

const panelVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, staggerChildren: 0.06 },
  },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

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

  // LOOKBOOK AUTO SLIDER
  useEffect(() => {
    if (pauseSlide) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % LOOKBOOK_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [pauseSlide]);

  // PASSWORD STRENGTH
  const getPasswordStrength = (password) => {
    if (!password) {
      return { level: 0, label: "", color: "" };
    }

    let score = 0;

    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) {
      return { level: 1, label: "Weak", color: "bg-red-500" };
    }

    if (score === 2) {
      return { level: 2, label: "Fair", color: "bg-amber-500" };
    }

    if (score === 3) {
      return { level: 3, label: "Good", color: "bg-purple-500" };
    }

    return { level: 4, label: "Strong", color: "bg-emerald-500" };
  };

  const passwordStrength = getPasswordStrength(obj.password);

  // FIELD VALIDATION
  const validateField = (name, value, currentObj = obj, currentMode = mode) => {
    if (name === "name" && currentMode === "signup") {
      if (!value.trim()) return "Name is required";
      if (value.trim().length < 3) return "Minimum 3 characters required";

      if (!/^[A-Za-z ]+$/.test(value.trim())) {
        return "Only letters and spaces allowed";
      }
    }

    if (name === "email") {
      if (!value.trim()) return "Email is required";
      if (!emailPattern.test(value)) return "Enter a valid email address";
    }

    if (name === "password") {
      if (!value) return "Password is required";
      if (value.length < 6) return "Minimum 6 characters required";
    }

    if (name === "confirmPassword" && currentMode === "signup") {
      if (!value) return "Confirm password is required";

      if (value !== currentObj.password) {
        return "Passwords do not match";
      }
    }

    return "";
  };

  // INPUT CHANGE
  const inputChange = (e) => {
    const { name, value } = e.target;

    const updatedObj = {
      ...obj,
      [name]: value,
    };

    setObj(updatedObj);

    setErrorObj((prev) => {
      const next = {
        ...prev,
        [name]: validateField(name, value, updatedObj),
      };

      if (name === "password" && updatedObj.confirmPassword) {
        next.confirmPassword =
          updatedObj.confirmPassword === value ? "" : "Passwords do not match";
      }

      if (name === "confirmPassword") {
        next.confirmPassword =
          value === updatedObj.password
            ? ""
            : value
              ? "Passwords do not match"
              : "Confirm password is required";
      }

      return next;
    });
  };

  // SWITCH SIGNUP / SIGNIN
  const switchMode = (nextMode) => {
    if (nextMode === mode) return;

    setMode(nextMode);
    setErrorObj({});
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  // SET USER COOKIES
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

  // LOGIN / SIGNUP
  const userLogin = (e) => {
    e.preventDefault();

    const fields =
      mode === "signup"
        ? ["name", "email", "password", "confirmPassword"]
        : ["email", "password"];

    const errors = {};

    fields.forEach((field) => {
      const error = validateField(field, obj[field], obj, mode);

      if (error) errors[field] = error;
    });

    setErrorObj(errors);

    if (Object.keys(errors).length > 0) return;

    const displayName =
      mode === "signup"
        ? obj.name.trim()
        : obj.email
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

    setUserCookies(displayName);
    navigate("/Dashboard");
  };

  // FIELD VALID CHECK
  const isFieldValid = (name) => {
    return obj[name].trim() !== "" && !errorObj[name];
  };

  // INPUT STYLING
  const inputClasses = (name, hasToggle = false) =>
    `w-full pl-10 ${hasToggle ? "pr-11" : "pr-10"} py-2.5 rounded-xl border text-[13px] text-white placeholder:text-white/35 outline-none transition-all duration-300 ${
      errorObj[name]
        ? "border-red-400 bg-red-500/10 focus:ring-2 focus:ring-red-500/20"
        : isFieldValid(name)
          ? "border-purple-400 bg-white/10 focus:ring-2 focus:ring-purple-500/20"
          : "border-white/10 bg-white/[0.04] hover:border-purple-400/50 focus:border-purple-400 focus:bg-white/[0.07] focus:ring-2 focus:ring-purple-500/20"
    }`;

  const currentSlide = LOOKBOOK_SLIDES[activeSlide];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="w-full max-w-full h-dvh min-h-0 overflow-hidden grid grid-cols-1 lg:grid-cols-[46%_54%] bg-[#080516] text-white"
    >
      {/* LEFT FORM PANEL */}

      <motion.div
        variants={panelVariants}
        className="relative flex flex-col w-full h-full min-h-0 overflow-y-auto overflow-x-hidden px-5 sm:px-9 lg:px-8 xl:px-14 py-3 bg-gradient-to-br from-[#0B071B] via-[#100823] to-[#18072A]"
      >
        {/* BACKGROUND GLOW */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 40, -20, 0],
              y: [0, -30, 20, 0],
              scale: [1, 1.15, 0.95, 1],
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-purple-600/20 blur-[100px]"
          />

          <motion.div
            animate={{
              x: [0, -30, 20, 0],
              y: [0, 30, -20, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-pink-600/15 blur-[100px]"
          />

          {Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute w-1 h-1 rounded-full bg-fuchsia-300"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 23) % 100}%`,
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.15, 0.9, 0.15],
                scale: [0.7, 1.4, 0.7],
              }}
              transition={{
                duration: 3 + (i % 4),
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* BRAND HEADER */}

        <motion.header
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 flex items-center justify-between shrink-0"
        >
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2.5 text-left group"
          >
            <motion.span
              whileHover={{ rotate: -10, scale: 1.08 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white font-serif italic text-xl flex items-center justify-center shadow-lg shadow-purple-500/30"
            >
              V
            </motion.span>

            <span className="leading-none">
              <span className="block text-lg font-bold tracking-tight">
                Vikas<span className="text-fuchsia-400">Dev</span>
              </span>

              <span className="block text-[8px] font-semibold uppercase tracking-[0.24em] text-purple-300 mt-1">
                Fashion Studio
              </span>
            </span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-2 text-[9px] font-semibold text-purple-200/70 tracking-wider">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
            />
            SEASON 2026
          </span>
        </motion.header>

        {/* CENTER FORM */}

        <main className="relative z-10 w-full max-w-[390px] mx-auto flex-1 min-h-0 flex flex-col justify-center py-2">
          {/* HEADING */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mb-3"
          >
            <motion.div
              animate={{
                rotate: [0, 12, -12, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/20 text-fuchsia-300 mb-2"
            >
              <Sparkles size={19} />
            </motion.div>

            <span className="block text-[9px] uppercase tracking-[0.24em] font-bold text-fuchsia-300">
              WELCOME TO VIKASDEV
            </span>

            <AnimatePresence mode="wait">
              <motion.h1
                key={mode}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
                className="text-2xl sm:text-[27px] font-bold tracking-tight mt-1"
              >
                {mode === "signup" ? "Create your account" : "Welcome back"}
              </motion.h1>
            </AnimatePresence>

            <p className="text-[11px] sm:text-xs text-purple-100/55 mt-1 leading-relaxed">
              {mode === "signup"
                ? "Join us and explore our exclusive fashion collections."
                : "Sign in to continue to your dashboard."}
            </p>
          </motion.div>

          {/* MODE SWITCH */}

          <div className="relative grid grid-cols-2 p-1 rounded-xl bg-white/[0.06] border border-white/10 mb-3">
            <motion.div
              layoutId="activeTab"
              className="absolute top-1 bottom-1 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-600/25"
              style={{
                width: "calc(50% - 4px)",
                left: mode === "signup" ? "4px" : "50%",
              }}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 30,
              }}
            />

            <button
              type="button"
              onClick={() => switchMode("signup")}
              className={`relative z-10 py-2 text-[11px] font-semibold rounded-lg transition-colors ${
                mode === "signup"
                  ? "text-white"
                  : "text-purple-100/55 hover:text-white"
              }`}
            >
              Create Account
            </button>

            <button
              type="button"
              onClick={() => switchMode("signin")}
              className={`relative z-10 py-2 text-[11px] font-semibold rounded-lg transition-colors ${
                mode === "signin"
                  ? "text-white"
                  : "text-purple-100/55 hover:text-white"
              }`}
            >
              Sign In
            </button>
          </div>

          {/* FORM */}

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              onSubmit={userLogin}
              noValidate
              variants={formVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              className="space-y-2"
            >
              {/* NAME */}

              {mode === "signup" && (
                <motion.div variants={fieldVariants}>
                  <label
                    htmlFor="login-name"
                    className="block text-[10px] font-semibold text-purple-100/80 mb-1"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-purple-300/70 pointer-events-none" />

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
                      <CheckCircle2 className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400 pointer-events-none" />
                    )}
                  </div>

                  {errorObj.name && <ErrorMessage message={errorObj.name} />}
                </motion.div>
              )}

              {/* EMAIL */}

              <motion.div variants={fieldVariants}>
                <label
                  htmlFor="login-email"
                  className="block text-[10px] font-semibold text-purple-100/80 mb-1"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-purple-300/70 pointer-events-none" />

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
                    <CheckCircle2 className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400 pointer-events-none" />
                  )}
                </div>

                {errorObj.email && <ErrorMessage message={errorObj.email} />}
              </motion.div>

              {/* PASSWORD */}

              <motion.div variants={fieldVariants}>
                <label
                  htmlFor="login-password"
                  className="block text-[10px] font-semibold text-purple-100/80 mb-1"
                >
                  Password
                </label>

                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-purple-300/70 pointer-events-none" />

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
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-purple-300 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* PASSWORD STRENGTH */}

                <AnimatePresence>
                  {mode === "signup" && obj.password && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-1.5 flex items-center gap-2"
                    >
                      <div className="flex-1 grid grid-cols-4 gap-1">
                        {[1, 2, 3, 4].map((bar) => (
                          <motion.span
                            key={bar}
                            animate={{
                              scaleX: bar <= passwordStrength.level ? 1 : 0.9,
                            }}
                            className={`h-1 rounded-full ${
                              bar <= passwordStrength.level
                                ? passwordStrength.color
                                : "bg-white/10"
                            }`}
                          />
                        ))}
                      </div>

                      <span className="text-[9px] font-semibold text-purple-100/60 w-10 text-right">
                        {passwordStrength.label}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {errorObj.password && (
                  <ErrorMessage message={errorObj.password} />
                )}
              </motion.div>

              {/* CONFIRM PASSWORD */}

              {mode === "signup" && (
                <motion.div variants={fieldVariants}>
                  <label
                    htmlFor="login-confirm-password"
                    className="block text-[10px] font-semibold text-purple-100/80 mb-1"
                  >
                    Confirm Password
                  </label>

                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-purple-300/70 pointer-events-none" />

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
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-purple-300 hover:text-white"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {errorObj.confirmPassword && (
                    <ErrorMessage message={errorObj.confirmPassword} />
                  )}
                </motion.div>
              )}

              {/* SECURITY NOTE */}

              <motion.div
                variants={fieldVariants}
                className="flex items-center justify-between text-[9px] text-purple-100/55 pt-0.5"
              >
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-fuchsia-300" />
                  Secure access
                </span>

                {mode === "signin" && <span>Password protected</span>}
              </motion.div>

              {/* SUBMIT BUTTON */}

              <motion.div variants={fieldVariants} className="pt-1">
                <motion.button
                  type="submit"
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                    boxShadow: "0 12px 30px rgba(192,38,211,0.3)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="group w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white text-xs font-semibold shadow-lg shadow-purple-600/20 transition-all duration-300"
                >
                  <span>
                    {mode === "signup" ? "Create Account" : "Sign In"}
                  </span>

                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </motion.button>
              </motion.div>
            </motion.form>
          </AnimatePresence>

          {/* FOOTER NOTE */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-2.5 text-center text-[9px] text-purple-100/45"
          >
            Protected session · Auto-expires after 30 minutes
          </motion.div>

          {/* SWITCH ACCOUNT */}

          <p className="text-center text-[10px] text-purple-100/55 mt-2.5 pt-2.5 border-t border-white/10">
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="font-bold text-fuchsia-300 hover:text-white"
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
                  className="font-bold text-fuchsia-300 hover:text-white"
                >
                  Create an account
                </button>
              </>
            )}
          </p>
        </main>

        {/* BOTTOM FOOTER */}

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="relative z-10 flex items-center justify-between gap-2 text-[8px] text-purple-100/35 shrink-0 pt-2"
        >
          <p>© 2026 VikasDev Studio. All rights reserved.</p>

          <div className="hidden sm:flex items-center gap-2">
            <span>Privacy</span>
            <span>·</span>
            <span>Terms</span>
          </div>
        </motion.footer>
      </motion.div>

      {/* RIGHT LOOKBOOK PANEL */}

      <aside
        className="relative hidden lg:flex flex-col justify-between w-full h-full min-h-0 bg-[#10091D] overflow-hidden p-8 xl:p-12"
        onMouseEnter={() => setPauseSlide(true)}
        onMouseLeave={() => setPauseSlide(false)}
      >
        {/* BACKGROUND IMAGE */}

        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.image}
            src={currentSlide.image}
            alt={currentSlide.collection}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{
              opacity: { duration: 0.8 },
              scale: { duration: 5.5, ease: "easeOut" },
            }}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        </AnimatePresence>

        {/* IMAGE OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-t from-[#090511]/95 via-[#13091F]/30 to-[#10091D]/20" />

        <div className="absolute inset-0 bg-purple-950/10 mix-blend-multiply" />

        {/* TOP CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative z-10 flex items-center justify-between text-white"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-black/25 backdrop-blur-md border border-white/20 px-3 py-2 text-[9px] font-medium tracking-[0.16em] uppercase">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-fuchsia-400"
            />
            {currentSlide.collection}
          </span>

          <span className="text-[9px] font-medium tracking-[0.2em] text-white/75 uppercase">
            {currentSlide.tag}
          </span>
        </motion.div>

        {/* BOTTOM EDITORIAL CONTENT */}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.tag}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-lg"
          >
            {/* RATINGS */}

            <div className="flex items-center gap-1.5 mb-4 text-fuchsia-300">
              {[1, 2, 3, 4, 5].map((n) => (
                <motion.span
                  key={n}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: n * 0.07 }}
                >
                  <Star className="w-3.5 h-3.5 fill-current" />
                </motion.span>
              ))}

              <span className="text-[11px] text-white/80 font-medium ml-2">
                4.9 / 5 from 2,400+ shoppers
              </span>
            </div>

            {/* QUOTE */}

            <blockquote className="font-serif italic text-2xl xl:text-[36px] leading-[1.25] text-white font-normal">
              &ldquo;{currentSlide.quote}&rdquo;
            </blockquote>

            {/* AUTHOR */}

            <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
              <div>
                <p className="text-sm font-semibold text-white">
                  {currentSlide.author}
                </p>

                <p className="text-[11px] text-white/70 mt-1">
                  {currentSlide.role}
                </p>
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
                        ? "w-8 bg-fuchsia-400"
                        : "w-3 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </aside>
    </motion.div>
  );
}

// ERROR COMPONENT

function ErrorMessage({ message }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1.5 text-red-400 text-[10px] mt-1"
    >
      <AlertCircle className="w-3 h-3 shrink-0" />
      {message}
    </motion.p>
  );
}
