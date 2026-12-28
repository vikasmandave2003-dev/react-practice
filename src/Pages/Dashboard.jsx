import React from "react";
import Hoc from "../Hoc/Hoc";
import { useCookies } from "react-cookie";
import { Navigate } from "react-router-dom";

function Dashboard({ cards = [], orders = [] }) {
  const [cookies] = useCookies(["name"]);

  if (!cookies.name) {
    return <Navigate to="/Login" replace />;
  }

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const salesData = [
    { day: "Mon", value: 40 },
    { day: "Tue", value: 65 },
    { day: "Wed", value: 50 },
    { day: "Thu", value: 85 },
    { day: "Fri", value: 60 },
    { day: "Sat", value: 100 },
    { day: "Sun", value: 75 },
  ];

  const topProducts = [
    {
      id: 1,
      name: "Men T-Shirt",
      category: "Fashion",
      price: 500,
      sold: 120,
      stock: 45,
    },
    {
      id: 2,
      name: "Sports Shoes",
      category: "Footwear",
      price: 1200,
      sold: 95,
      stock: 20,
    },
    {
      id: 3,
      name: "Smart Watch",
      category: "Accessories",
      price: 2000,
      sold: 75,
      stock: 8,
    },
    {
      id: 4,
      name: "Travel Bag",
      category: "Accessories",
      price: 900,
      sold: 60,
      stock: 35,
    },
  ];

  const lowStockProducts = [
    { id: 1, name: "Smart Watch", stock: 5 },
    { id: 2, name: "Sports Shoes", stock: 8 },
    { id: 3, name: "Men T-Shirt", stock: 3 },
  ];

  const icons = ["👥", "📦", "🛒", "💰"];
  const changes = ["+12.5%", "+8.2%", "+15.3%", "+10.8%"];

  const getStatusStyle = (status) => {
    if (status === "Completed" || status === "Delivered") {
      return "bg-green-100 text-green-700 border-green-200";
    }

    if (status === "Pending" || status === "Processing") {
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }

    if (status === "Cancelled") {
      return "bg-red-100 text-red-700 border-red-200";
    }

    if (status === "Shipped") {
      return "bg-blue-100 text-blue-700 border-blue-200";
    }

    return "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Dashboard Header */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / DASHBOARD
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Welcome Back, {cookies.name} 👋
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Here's what's happening with your store today.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              <span className="text-xs font-medium text-white">
                Dashboard Active
              </span>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4 w-fit">
            <p className="text-xs text-blue-200 font-medium">TODAY'S DATE</p>
            <h3 className="text-lg font-bold text-white mt-1">{today}</h3>
            <p className="text-xs text-slate-300 mt-1">
              Have a productive day!
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Cards */}
      <section>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Business Overview
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Your store performance at a glance.
            </p>
          </div>

          <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-2 rounded-lg w-fit">
            Live Overview
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {cards.map((item, index) => (
            <div
              key={item.id ?? item.title ?? index}
              className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="text-sm text-slate-500 font-medium">
                    {item.title}
                  </p>

                  <h3
                    className={`text-2xl sm:text-3xl font-bold mt-3 ${item.color}`}
                  >
                    {item.value}
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl group-hover:bg-blue-100 transition">
                  {icons[index] || "📊"}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
                  {changes[index] || "+0%"}
                </span>

                <span className="text-xs text-slate-400">vs last month</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sales Analytics */}
      <section className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">
              Sales Analytics
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Weekly sales performance overview.
            </p>
          </div>

          <span className="text-sm font-semibold bg-blue-50 text-blue-700 px-4 py-2 rounded-xl">
            This Week
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <div className="min-w-[500px]">
            <div className="grid grid-cols-7 gap-4 h-56">
              {salesData.map((item) => (
                <div
                  key={item.day}
                  className="flex flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-semibold text-slate-500">
                    {item.value}%
                  </span>

                  <div className="w-full h-full flex items-end justify-center bg-slate-50 rounded-xl overflow-hidden">
                    <div
                      style={{ height: `${item.value}%` }}
                      className="w-full max-w-12 bg-gradient-to-t from-blue-700 to-blue-400 rounded-t-lg hover:from-indigo-700 hover:to-indigo-400 transition-all duration-300"
                    ></div>
                  </div>

                  <span className="text-xs font-semibold text-slate-500">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">
              Recent Orders
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Latest customer orders and their status.
            </p>
          </div>

          <span className="text-xs bg-blue-50 text-blue-700 font-bold px-3 py-2 rounded-lg">
            {orders.length} Total Orders
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">
            <thead className="bg-slate-50">
              <tr>
                {["Order ID", "Customer", "Product", "Status"].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider"
                    >
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>

            <tbody>
              {orders.length > 0 ? (
                orders.slice(0, 5).map((item, index) => (
                  <tr
                    key={item.id ?? index}
                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="p-4 text-sm font-bold text-blue-700">
                      #{String(item.id ?? index + 1).slice(0, 8)}
                    </td>

                    <td className="p-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.name || item.customer || "Customer"}
                      </p>
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      {item.product || "Product"}
                    </td>

                    <td className="p-4">
                      <span
                        className={`inline-flex px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusStyle(item.status)}`}
                      >
                        {item.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-10 text-center">
                    <div className="text-4xl mb-3">📦</div>
                    <p className="text-sm font-semibold text-slate-700">
                      No orders available
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      New orders will appear here.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-slate-100">
          <p className="text-xs text-slate-400">
            Showing latest {Math.min(orders.length, 5)} orders
          </p>
        </div>
      </section>

      {/* Top Products + Low Stock */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Top Selling Products */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-200">
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">
              Top Selling Products
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Best performing products in your store.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead className="bg-slate-50">
                <tr>
                  {["Product", "Price", "Sold", "Stock", "Revenue"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>

              <tbody>
                {topProducts.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="p-4">
                      <p className="font-bold text-sm text-slate-800">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {item.category}
                      </p>
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      ₹{item.price.toLocaleString("en-IN")}
                    </td>

                    <td className="p-4 text-sm font-semibold text-slate-700">
                      {item.sold}
                    </td>

                    <td className="p-4">
                      <span
                        className={`text-sm font-bold ${item.stock <= 10 ? "text-red-600" : "text-green-600"}`}
                      >
                        {item.stock}
                      </span>
                    </td>

                    <td className="p-4 text-sm font-bold text-green-600">
                      ₹{(item.price * item.sold).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center gap-2">
            <h2 className="text-lg font-bold text-slate-800">
              Low Stock Alerts
            </h2>

            <span className="bg-red-50 text-red-600 text-xs font-bold px-3 py-1.5 rounded-lg">
              {lowStockProducts.length} Alerts
            </span>
          </div>

          <p className="text-sm text-slate-500 mt-1">
            Products that need restocking.
          </p>

          <div className="space-y-3 mt-5">
            {lowStockProducts.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-xl"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white flex items-center justify-center text-xl">
                    📦
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-slate-800 truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Remaining Stock
                    </p>
                  </div>
                </div>

                <span className="text-red-600 font-bold text-sm whitespace-nowrap">
                  {item.stock} Left
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 p-3 bg-amber-50 border border-amber-100 rounded-xl">
            <p className="text-xs font-semibold text-amber-800">
              ⚠️ Keep an eye on your inventory and restock low-stock products.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 pt-5 pb-2 text-center">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Admin Dashboard. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Hoc(Dashboard);
