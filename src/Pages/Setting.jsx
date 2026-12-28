import Hoc from "@/Hoc/Hoc";
import React, { useState } from "react";

function Setting() {
  let [name, setName] = useState("Vikas");
  let [email, setEmail] = useState("vikas@gmail.com");
  let [phone, setPhone] = useState("9876543210");
  let [notification, setNotification] = useState(true);
  let [darkMode, setDarkMode] = useState(false);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / SETTINGS
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Account Settings
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Manage your profile, preferences and security.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              <span className="text-xs font-medium text-white">
                Account Active
              </span>
            </div>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-3xl">
            ⚙️
          </div>
        </div>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
            👤
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Profile Settings
            </h2>
            <p className="text-sm text-slate-500">
              Update your personal account information.
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-7">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
              {name.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="text-center sm:text-left">
              <h3 className="font-bold text-slate-800 text-lg">
                {name || "Your Name"}
              </h3>
              <p className="text-sm text-slate-500">Administrator Account</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full border border-slate-200 p-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border border-slate-200 p-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone"
                maxLength={10}
                className="w-full border border-slate-200 p-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>
          </div>

          <div className="mt-7 flex justify-end">
            <button
              onClick={() => alert("Profile Updated Successfully!")}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
            🎨
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">Preferences</h2>
            <p className="text-sm text-slate-500">
              Customize your application experience.
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Email Notification */}
          <div className="flex justify-between items-center gap-4 border-b border-slate-100 pb-6">
            <div>
              <h3 className="font-semibold text-slate-800">
                Email Notifications
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Receive updates and alerts through email.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setNotification(!notification)}
              className={`w-12 h-6 rounded-full relative transition shrink-0 ${notification ? "bg-blue-600" : "bg-slate-300"}`}
              aria-label="Toggle email notifications"
              aria-pressed={notification}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notification ? "left-7" : "left-1"}`}
              ></span>
            </button>
          </div>

          {/* Dark Mode */}
          <div className="flex justify-between items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-800">Dark Mode</h3>

              <p className="text-sm text-slate-500 mt-1">
                Enable dark mode preference.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full relative transition shrink-0 ${darkMode ? "bg-blue-600" : "bg-slate-300"}`}
              aria-label="Toggle dark mode"
              aria-pressed={darkMode}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${darkMode ? "left-7" : "left-1"}`}
              ></span>
            </button>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-xl">
            🔒
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Security Settings
            </h2>

            <p className="text-sm text-slate-500">
              Protect your account and personal information.
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-800">Change Password</h3>

              <p className="text-sm text-slate-500 mt-1">
                Update your account password regularly.
              </p>
            </div>

            <button
              onClick={() => alert("Change Password Clicked")}
              className="bg-slate-900 text-white px-5 py-3 rounded-xl font-semibold hover:bg-slate-700 transition"
            >
              Change Password
            </button>
          </div>

          <div className="border-t border-slate-100 pt-5 flex items-center gap-3">
            <span className="text-xl">🛡️</span>

            <div>
              <h3 className="text-sm font-semibold text-green-700">
                Your Account is Protected
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                Keep your account information secure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 py-3">
        Admin Settings Panel • Manage your account securely
      </div>
    </div>
  );
}

export default Hoc(Setting);
