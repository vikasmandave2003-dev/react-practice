import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { useCookies } from "react-cookie";

export default function Login() {
  const navigate = useNavigate();
  const [, setCookie] = useCookies(["name", "expiresAt"]);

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

  const setUserCookies = () => {
    const expiresAt = Date.now() + 30 * 60 * 1000;
    setCookie("name", obj.name.trim(), {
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
    if (score === 3) return { level: 3, label: "Good", color: "bg-blue-500" };
    return { level: 4, label: "Strong", color: "bg-emerald-500" };
  };

  const passwordStrength = getPasswordStrength(obj.password);

  const validateField = (name, value, currentObj) => {
    if (name === "name") {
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
    if (name === "confirmPassword") {
      if (value === "") return "Confirm password is required";
      if (value !== currentObj.password) return "Passwords do not match";
    }
    return "";
  };

  const inputchange = (e) => {
    const { name, value } = e.target;
    const updatedObj = { ...obj, [name]: value };
    setobj(updatedObj);

    const error = validateField(name, value, updatedObj);

    seterrorObj((prev) => ({
      ...prev,
      [name]: error,
      ...(name === "password" && updatedObj.confirmPassword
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
    const errors = {
      name: validateField("name", obj.name, obj),
      email: validateField("email", obj.email, obj),
      password: validateField("password", obj.password, obj),
      confirmPassword: validateField("confirmPassword", obj.confirmPassword, obj),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(errors).filter(([, msg]) => msg !== "")
    );

    seterrorObj(filteredErrors);

    if (Object.keys(filteredErrors).length === 0) {
      setUserCookies();
      navigate("/Dashboard");
    }
  };

  const isFieldValid = (name) =>
    obj[name].trim() !== "" && !errorObj[name];

  const inputClasses = (name, hasRightToggle = false) =>
    `w-full pl-11 ${hasRightToggle ? "pr-11" : "pr-10"} py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/70 outline-none transition-all duration-200 ${
      errorObj[name]
        ? "border-red-300 bg-red-50/40 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
        : isFieldValid(name)
          ? "border-emerald-300/80 bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
          : "border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
    }`;

  return (
    <div className="relative min-h-screen bg-[#f4f5f8] text-slate-900 flex flex-col px-4 py-5 sm:px-6 lg:px-10 overflow-hidden">
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-32 w-[480px] h-[480px] rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 w-[480px] h-[480px] rounded-full bg-pink-200/35 blur-3xl"
      />

      {/* Top Bar */}
      <nav className="relative z-10 w-full max-w-6xl mx-auto flex justify-between items-center mb-6">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-left group cursor-pointer"
        >
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950">
            Vikas<span className="text-blue-600">Dev</span>
            <span className="text-pink-500">.</span>
          </h1>
          <p className="text-[10px] tracking-[0.28em] font-semibold text-slate-500 uppercase">
            Fashion &amp; Lifestyle
          </p>
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 bg-white/80 hover:bg-white border border-slate-200 px-3.5 py-2 rounded-full shadow-sm transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shop</span>
        </button>
      </nav>

      {/* Main Split Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center">
        <div className="w-full max-w-6xl bg-white rounded-[28px] shadow-[0_24px_80px_-24px_rgba(15,23,42,0.18)] border border-slate-200/80 overflow-hidden grid lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: Form Section */}
          <div className="px-6 sm:px-10 lg:px-14 py-9 sm:py-11 flex flex-col justify-center">
            <div className="w-full max-w-md mx-auto">
              {/* Heading */}
              <div className="mb-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-[11px] font-semibold text-blue-700 mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Welcome to VikasDev
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Create your account
                </h2>
                <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                  Sign up to unlock your dashboard, saved cart, and curated
                  fashion collections.
                </p>
              </div>

              <form onSubmit={userLogin} noValidate className="space-y-4">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="login-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full name <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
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
                      <CheckCircle2 className="w-[18px] h-[18px] absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />
                    )}
                  </div>
                  {errorObj.name && (
                    <p className="flex items-center gap-1 text-red-600 text-xs mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorObj.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email address <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      id="login-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={obj.email}
                      onChange={inputchange}
                      placeholder="you@example.com"
                      className={inputClasses("email")}
                    />
                    {isFieldValid("email") && (
                      <CheckCircle2 className="w-[18px] h-[18px] absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />
                    )}
                  </div>
                  {errorObj.email && (
                    <p className="flex items-center gap-1 text-red-600 text-xs mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorObj.email}</span>
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Password <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="new-password"
                      value={obj.password}
                      onChange={inputchange}
                      placeholder="Minimum 6 characters"
                      className={inputClasses("password", true)}
                    />
                    <button
                      type="button"
                      onClick={() => setshowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-[18px] h-[18px]" />
                      ) : (
                        <Eye className="w-[18px] h-[18px]" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {obj.password && (
                    <div className="mt-2">
                      <div className="grid grid-cols-4 gap-1.5">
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
                      <p className="text-[11px] text-slate-500 mt-1">
                        Strength:{" "}
                        <span className="font-semibold text-slate-700">
                          {passwordStrength.label}
                        </span>
                      </p>
                    </div>
                  )}

                  {errorObj.password && (
                    <p className="flex items-center gap-1 text-red-600 text-xs mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorObj.password}</span>
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="login-confirm-password"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Confirm password <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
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
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-[18px] h-[18px]" />
                      ) : (
                        <Eye className="w-[18px] h-[18px]" />
                      )}
                    </button>
                  </div>
                  {errorObj.confirmPassword && (
                    <p className="flex items-center gap-1 text-red-600 text-xs mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorObj.confirmPassword}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="group w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-slate-950 hover:bg-blue-600 active:scale-[0.99] text-white text-sm font-semibold shadow-lg shadow-slate-950/15 hover:shadow-blue-600/25 transition-all duration-200 cursor-pointer"
                  >
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </button>
                </div>
              </form>

              {/* Trust / Security Note */}
              <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Your session stays securely active for 30 minutes</span>
              </div>

              {/* Footer Link */}
              <p className="text-center text-xs text-slate-500 mt-5 pt-5 border-t border-slate-100">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/Login")}
                  className="font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </p>
            </div>
          </div>

          {/* Right: Editorial Visual Showcase */}
          <div className="relative hidden lg:flex flex-col justify-between min-h-[640px] bg-slate-950 overflow-hidden p-10">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85"
              alt="Curated fashion editorial look"
              className="absolute inset-0 w-full h-full object-cover object-top scale-[1.01]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/25" />

            {/* Top Label */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                New Season 2026
              </span>
              <span className="text-[11px] font-medium tracking-[0.2em] text-white/75 uppercase">
                Est. 2026
              </span>
            </div>

            {/* Bottom Content & Glass Stats Card */}
            <div className="relative z-10 space-y-6">
              <div>
                <p className="text-pink-300 text-xs font-semibold tracking-[0.24em] uppercase mb-3">
                  Dress Different. Feel Confident.
                </p>
                <h2 className="text-4xl xl:text-5xl font-bold text-white leading-[1.12] tracking-tight">
                  Fashion is
                  <span className="block font-serif italic font-normal text-pink-200 mt-1">
                    your identity.
                  </span>
                </h2>
                <p className="text-sm text-slate-200/85 leading-relaxed max-w-sm mt-4">
                  Discover timeless essentials, curated seasonal drops, and
                  premium styles designed to elevate your everyday wardrobe.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 text-white">
                <div>
                  <p className="text-lg font-bold">120+</p>
                  <p className="text-[11px] text-slate-300">Curated Styles</p>
                </div>
                <div className="border-x border-white/15 px-3">
                  <p className="text-lg font-bold">4.9★</p>
                  <p className="text-[11px] text-slate-300">Customer Rating</p>
                </div>
                <div className="pl-1">
                  <p className="text-lg font-bold">Free</p>
                  <p className="text-[11px] text-slate-300">Fast Delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 mt-6 text-[11px] text-slate-500">
        <p>© 2026 VikasDev. All rights reserved.</p>
        <p>Curated Fashion &amp; Lifestyle Store</p>
      </footer>
    </div>
  );
}
