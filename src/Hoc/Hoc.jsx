import React from "react";
import { NavLink } from "react-router-dom";

const Hoc = (WrappedComponent) => {
  const DashboardLayout = (props) => {
    let menu = [
      { name: "Dashboard", path: "/Dashboard", icon: "🏠" },
      { name: "AllProducts", path: "/AllProducts", icon: "📦" },
      { name: "AllOrders", path: "/AllOrders", icon: "🛒" },
      { name: "AllCustomers", path: "/AllCustomers", icon: "👥" },
      { name: "AllCategories", path: "/AllCategories", icon: "📂" },
      { name: "SalesOverview", path: "/SalesOverview", icon: "📊" },
      { name: "Reports", path: "/Reports", icon: "📄" },
      { name: "Payment", path: "/Payment", icon: "💳" },
      { name: "Setting", path: "/Setting", icon: "⚙️" },
    ];

    let cards = [
      { title: "Total Users", value: "1,250", color: "text-blue-600" },
      { title: "Products", value: "850", color: "text-purple-600" },
      { title: "Orders", value: "320", color: "text-green-600" },
      { title: "Revenue", value: "₹45,000", color: "text-orange-600" },
    ];

    let orders = [
      { id: 101, name: "Rahul", product: "Laptop", status: "Completed" },
      { id: 102, name: "Amit", product: "Mobile", status: "Pending" },
      { id: 103, name: "Priya", product: "Keyboard", status: "Completed" },
    ];

    return (
      <div className="w-full min-h-screen bg-slate-100">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-[130px] sm:w-[170px] md:w-[200px] lg:w-64 shrink-0 bg-slate-950 text-white p-2 sm:p-3 md:p-4 sticky top-[74px] xl:top-[78px] h-[calc(100vh-74px)] xl:h-[calc(100vh-78px)] overflow-y-auto mt-[74px] xl:mt-[78px]">
            <h2 className="text-sm sm:text-lg lg:text-xl font-bold text-blue-400 mb-6 text-center lg:text-left">
              <span className="hidden sm:inline">ADMIN PANEL</span>
              <span className="sm:hidden">ADMIN</span>
            </h2>

            <ul className="grid grid-cols-1 gap-2">
              {menu.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.name === "Dashboard"}
                    className={({ isActive }) =>
                      `flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 lg:gap-3 p-2 sm:p-3 rounded-lg text-[10px] sm:text-xs lg:text-sm text-center sm:text-left transition-all
                      ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "hover:bg-slate-800 text-gray-300"
                      }`
                    }
                  >
                    <span className="text-lg sm:text-base">{item.icon}</span>

                    <span className="break-words">{item.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main Content */}

          <div className="flex-1 min-w-0 mt-[74px] xl:mt-[78px]">
            {/* Professional Admin Header */}
            <header className="sticky top-[74px] xl:top-[78px] z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
              <div className="min-h-[76px] px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-4">
                {/* Left Side */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white text-lg font-bold shadow-md shadow-blue-200">
                    A
                  </div>

                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-slate-800">
                      Admin Dashboard
                    </h2>

                    <p className="text-xs text-slate-400 mt-0.5">
                      Welcome back, Admin
                    </p>
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-3 sm:gap-5">
                  {/* Search */}
                  <div className="relative hidden sm:block">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                      🔍
                    </span>

                    <input
                      type="text"
                      placeholder="Search anything..."
                      className="w-40 md:w-64 bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                  {/* Notification */}
                  <button
                    type="button"
                    className="relative w-10 h-10 rounded-xl bg-slate-50 hover:bg-blue-50 flex items-center justify-center text-lg transition"
                    aria-label="Notifications"
                  >
                    🔔
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                  </button>

                  {/* Divider */}
                  <div className="hidden sm:block h-9 w-px bg-slate-200"></div>

                  {/* Admin Profile */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
                      AD
                    </div>

                    <div className="hidden sm:block">
                      <h3 className="text-sm font-bold text-slate-800">
                        Admin
                      </h3>

                      <p className="text-xs text-slate-400">Super Admin</p>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Page Section */}
            <main className="w-full min-w-0 p-2 sm:p-3 md:p-5">
              <WrappedComponent {...props} cards={cards} orders={orders} />
            </main>
          </div>
        </div>
      </div>
    );
  };

  return DashboardLayout;
};

export default Hoc;
