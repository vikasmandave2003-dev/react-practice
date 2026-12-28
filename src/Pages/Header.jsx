import React, { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useSelector } from "react-redux";
import {
  ChevronDown,
  Home,
  Image,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Package,
  ShoppingCart,
  Users,
  Wrench,
  X,
} from "lucide-react";

export default function Header(props) {
  const navigate = useNavigate();
  const [, , removeCookie] = useCookies(["name"]);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const userLogout = () => {
    removeCookie("name", { path: "/" });
    setMenuOpen(false);
    setOpen(null);
    navigate("/Login");
  };

  const [open, setOpen] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Service", path: "/Service", icon: Wrench },
    { name: "About", path: "/About", icon: Info },
    { name: "Contact", path: "/Contact", icon: Mail },
    { name: "Gallery", path: "/Gallery", icon: Image },
  ];

  const products = [
    { name: "All Products", path: "/Products" },
    { name: "Men Fashion", path: "/Products/MenFashion" },
    { name: "Women Fashion", path: "/Products/WomenFashion" },
  ];

  const users = [
    { name: "User", path: "/User" },
    { name: "User Table", path: "/User/UserTable" },
    { name: "User Form", path: "/User/Form" },
  ];

  // Close Menu
  const closeMenu = () => {
    setMenuOpen(false);
    setOpen(null);
  };

  // Toggle Dropdown
  const toggleDropdown = (name) => {
    setOpen((prev) => (prev === name ? null : name));
  };

  // Active Dropdown
  const productActive = location.pathname.startsWith("/Products");
  const userActive = location.pathname.startsWith("/User");

  // Resize Event
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMenuOpen(false);
        setOpen(null);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Close Dropdown / Mobile Menu On Outside Click / Escape
  useEffect(() => {
    if (!open && !menuOpen) return;
    const handleOutsideClick = (event) => {
      if (open && !event.target.closest("[data-dropdown]")) {
        setOpen(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(null);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, menuOpen]);

  // Body Scroll
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Normal Active Link
  const linkStyle = ({ isActive }) =>
    `transition-colors duration-200 hover:text-blue-400 ${
      isActive ? "text-blue-400" : "text-white"
    }`;

  // Dropdown Active Link
  const dropdownLink = ({ isActive }) =>
    `!block !w-full !px-4 !py-3 !rounded-lg transition-colors duration-200 ${
      isActive
        ? "!bg-blue-600 !text-white"
        : "!bg-black !text-white hover:!bg-gray-800 hover:!text-blue-400"
    }`;

  // Mobile Drawer Link Styles
  const mobileLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition-colors duration-200 ${
      isActive
        ? "bg-blue-600/15 !text-blue-400 ring-1 ring-blue-500/30"
        : "!text-slate-200 hover:bg-white/5 hover:!text-white"
    }`;

  const mobileDropdownLink = ({ isActive }) =>
    `block w-full px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-blue-600/20 !text-blue-300"
        : "!text-slate-300 hover:bg-white/5 hover:!text-white"
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#030817] text-white shadow-lg border-b-2 border-b-blue-500">
      {/* Navbar */}
      <nav className="w-full px-5 py-4 flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" onClick={closeMenu} className="shrink-0">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
            Vikas<span className="text-blue-500">Dev</span>
          </h1>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="!hidden xl:!flex !flex-row items-center gap-7 text-base font-semibold whitespace-nowrap">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={linkStyle}
                end={item.path === "/"}
              >
                {item.name}
              </NavLink>
            </li>
          ))}

          {/* Desktop Products Dropdown */}
          <li className="relative" data-dropdown="products">
            <button
              type="button"
              onClick={() => toggleDropdown("products")}
              className={`flex items-center gap-2 transition ${
                productActive
                  ? "text-blue-400"
                  : "text-white hover:text-blue-400"
              }`}
            >
              Products
              <span
                className={`transition-transform ${
                  open === "products" ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {open === "products" && (
              <ul className="!flex !flex-col !items-stretch absolute top-full left-0 mt-4 !w-52 !bg-black !text-white rounded-xl shadow-2xl !p-2 !gap-1 z-50">
                {products.map((item) => (
                  <li key={item.path} className="!block !w-full">
                    <NavLink
                      to={item.path}
                      end
                      onClick={() => setOpen(null)}
                      className={dropdownLink}
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Desktop User Dropdown */}
          <li className="relative" data-dropdown="user">
            <button
              type="button"
              onClick={() => toggleDropdown("user")}
              className={`flex items-center gap-2 transition ${
                userActive ? "text-blue-400" : "text-white hover:text-blue-400"
              }`}
            >
              UserData
              <span
                className={`transition-transform ${
                  open === "user" ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {open === "user" && (
              <ul className="!flex !flex-col !items-stretch absolute top-full left-0 mt-4 !w-52 !bg-black !text-white rounded-xl shadow-2xl !p-2 !gap-1 z-50">
                {users.map((item) => (
                  <li key={item.path} className="!block !w-full">
                    <NavLink
                      to={item.path}
                      end
                      onClick={() => setOpen(null)}
                      className={dropdownLink}
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Desktop Cart */}
          <li>
            <NavLink
              to="/Cart"
              className={({ isActive }) =>
                `relative inline-flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-200 border ${
                  isActive
                    ? "bg-purple-600 border-purple-500 text-white"
                    : "border-gray-700 text-white hover:border-blue-400 hover:text-blue-400"
                }`
              }
            >
              <span>🛒</span>
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-[11px] font-bold min-w-[20px] h-[20px] px-1 rounded-full flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </NavLink>
          </li>

          {/* Desktop Dashboard */}
          <li>
            <NavLink
              to="/Dashboard"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-full transition-colors duration-200 shadow-md"
            >
              Dashboard
            </NavLink>
          </li>

          {/* Desktop Logout */}
          <li>
            <button
              type="button"
              onClick={userLogout}
              className="bg-red-600 hover:bg-red-700 px-6 py-2.5 rounded-full transition-colors duration-200 shadow-md"
            >
              Logout
            </button>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(true);
            setOpen(null);
          }}
          className="!inline-flex xl:!hidden items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-blue-400 transition-colors duration-200"
          aria-label="Open navigation"
          aria-expanded={menuOpen}
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>

      {/* Mobile Slide-In Drawer Menu */}
      {menuOpen && (
        <div
          className="mobile-drawer-backdrop fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-sm flex justify-end xl:!hidden"
          onClick={closeMenu}
        >
          <aside
            className="mobile-drawer-panel flex flex-col w-[85vw] max-w-[340px] h-full bg-[#070d1f] border-l border-white/10 shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 sticky top-0 bg-[#070d1f]/95 backdrop-blur-md z-10">
              <NavLink to="/" onClick={closeMenu} className="shrink-0">
                <h2 className="text-xl font-bold tracking-wide !text-white">
                  Vikas<span className="text-blue-500">Dev</span>
                </h2>
              </NavLink>

              <button
                type="button"
                onClick={closeMenu}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-red-500/15 hover:border-red-500/30 hover:text-red-400 transition-colors duration-200"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Navigation */}
            <div className="flex-1 px-4 py-5 space-y-6">
              <div>
                <p className="px-3.5 mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  Menu
                </p>
                <ul className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.name}>
                        <NavLink
                          to={item.path}
                          onClick={closeMenu}
                          className={mobileLinkStyle}
                          end={item.path === "/"}
                        >
                          <Icon className="w-[18px] h-[18px] shrink-0 opacity-85" />
                          <span>{item.name}</span>
                        </NavLink>
                      </li>
                    );
                  })}

                  {/* Mobile Products Dropdown */}
                  <li data-dropdown="products">
                    <button
                      type="button"
                      onClick={() => toggleDropdown("products")}
                      className={`flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition-colors duration-200 ${
                        productActive
                          ? "bg-blue-600/15 text-blue-400 ring-1 ring-blue-500/30"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Package className="w-[18px] h-[18px] shrink-0 opacity-85" />
                        <span>Products</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          open === "products"
                            ? "rotate-180 text-blue-400"
                            : "text-slate-400"
                        }`}
                      />
                    </button>

                    {open === "products" && (
                      <ul className="mt-1.5 ml-6 pl-3 border-l border-white/10 space-y-1">
                        {products.map((item) => (
                          <li key={item.path}>
                            <NavLink
                              to={item.path}
                              end
                              onClick={closeMenu}
                              className={mobileDropdownLink}
                            >
                              {item.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>

                  {/* Mobile User Dropdown */}
                  <li data-dropdown="user">
                    <button
                      type="button"
                      onClick={() => toggleDropdown("user")}
                      className={`flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition-colors duration-200 ${
                        userActive
                          ? "bg-blue-600/15 text-blue-400 ring-1 ring-blue-500/30"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Users className="w-[18px] h-[18px] shrink-0 opacity-85" />
                        <span>UserData</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          open === "user"
                            ? "rotate-180 text-blue-400"
                            : "text-slate-400"
                        }`}
                      />
                    </button>

                    {open === "user" && (
                      <ul className="mt-1.5 ml-6 pl-3 border-l border-white/10 space-y-1">
                        {users.map((item) => (
                          <li key={item.path}>
                            <NavLink
                              to={item.path}
                              end
                              onClick={closeMenu}
                              className={mobileDropdownLink}
                            >
                              {item.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                </ul>
              </div>

              {/* Account & Cart Section */}
              <div>
                <p className="px-3.5 mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  Account
                </p>
                <div className="space-y-2">
                  <NavLink
                    to="/Cart"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-[15px] font-medium border transition-colors duration-200 ${
                        isActive
                          ? "bg-purple-600/20 border-purple-500/40 !text-purple-200"
                          : "bg-white/[0.03] border-white/10 !text-slate-200 hover:bg-white/5 hover:!text-white"
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingCart className="w-[18px] h-[18px] shrink-0 text-purple-400" />
                      <span>Cart</span>
                    </span>
                    <span
                      className={`text-xs font-bold min-w-[24px] h-6 px-2 rounded-full flex items-center justify-center ${
                        cartCount > 0
                          ? "bg-pink-600 text-white"
                          : "bg-white/10 text-slate-400"
                      }`}
                    >
                      {cartCount}
                    </span>
                  </NavLink>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <NavLink
                      to="/Dashboard"
                      onClick={closeMenu}
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 !text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200 shadow-md shadow-blue-950/50"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>Dashboard</span>
                    </NavLink>

                    <button
                      type="button"
                      onClick={userLogout}
                      className="flex items-center justify-center gap-2 bg-red-600/15 hover:bg-red-600 border border-red-500/30 text-red-400 hover:text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="px-5 py-4 border-t border-white/10 text-center text-xs text-slate-500">
              © 2026 VikasDev. All rights reserved.
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
