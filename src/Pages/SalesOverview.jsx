import Hoc from "@/Hoc/Hoc";
import React, { useState } from "react";

function SalesOverview() {
  let [filter, setFilter] = useState("Monthly");

  let cards = [
    {
      title: "Total Revenue",
      value: "₹85,450",
      growth: "+12.5%",
      icon: "₹",
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Total Sales",
      value: "1,250",
      growth: "+8.2%",
      icon: "↗",
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Total Orders",
      value: "850",
      growth: "+15.3%",
      icon: "▣",
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      title: "Average Order",
      value: "₹1,250",
      growth: "+5.4%",
      icon: "◈",
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
  ];

  let sales = [
    { month: "Jan", amount: 40 },
    { month: "Feb", amount: 65 },
    { month: "Mar", amount: 50 },
    { month: "Apr", amount: 85 },
    { month: "May", amount: 60 },
    { month: "Jun", amount: 95 },
    { month: "Jul", amount: 75 },
    { month: "Aug", amount: 90 },
    { month: "Sep", amount: 55 },
    { month: "Oct", amount: 80 },
    { month: "Nov", amount: 70 },
    { month: "Dec", amount: 100 },
  ];

  let orders = [
    {
      id: "#ORD101",
      product: "Laptop",
      customer: "Rahul",
      amount: "₹45,000",
      status: "Completed",
    },
    {
      id: "#ORD102",
      product: "Mobile",
      customer: "Amit",
      amount: "₹25,000",
      status: "Pending",
    },
    {
      id: "#ORD103",
      product: "Keyboard",
      customer: "Priya",
      amount: "₹2,500",
      status: "Completed",
    },
    {
      id: "#ORD104",
      product: "Headphones",
      customer: "Vijay",
      amount: "₹3,500",
      status: "Cancelled",
    },
    {
      id: "#ORD105",
      product: "Monitor",
      customer: "Neha",
      amount: "₹15,000",
      status: "Pending",
    },
  ];

  let products = [
    { name: "Laptop", sales: 450, percent: "90%", color: "bg-blue-600" },
    { name: "Mobile", sales: 380, percent: "75%", color: "bg-purple-600" },
    { name: "Headphones", sales: 250, percent: "50%", color: "bg-green-600" },
    { name: "Keyboard", sales: 180, percent: "35%", color: "bg-orange-500" },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Page Header */}

      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / ANALYTICS
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Sales Overview
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Track revenue, sales and business performance.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>

              <span className="text-xs font-medium text-white">
                Business Analytics
              </span>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl p-3">
            <p className="text-xs text-blue-200 mb-2">Select Period</p>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full sm:w-40 bg-white text-slate-800 font-semibold p-2.5 rounded-lg outline-none cursor-pointer"
            >
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Yearly</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-slate-500 font-semibold text-sm">
                {item.title}
              </h2>

              <div
                className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold`}
              >
                {item.icon}
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-5">
              {item.value}
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <span className="text-green-600 text-sm font-bold">
                {item.growth}
              </span>

              <span className="text-slate-400 text-xs">from last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Analytics */}

      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Revenue Analytics
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Revenue performance throughout the year
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Total Revenue</p>

            <h2 className="text-2xl font-bold text-blue-600">₹85,450</h2>
          </div>
        </div>

        {/* Bar Chart */}

        <div className="w-full overflow-x-auto">
          <div className="flex items-end justify-between gap-3 h-64 min-w-[550px] border-b border-l border-slate-200 p-3">
            {sales.map((item, index) => (
              <div
                key={index}
                className="flex-1 h-full flex flex-col justify-end items-center gap-2 group"
              >
                <div className="w-full flex justify-center items-end h-full">
                  <div
                    title={`${item.amount}%`}
                    style={{ height: `${item.amount}%` }}
                    className="w-full max-w-12 bg-gradient-to-t from-blue-700 to-blue-400 hover:from-indigo-700 hover:to-indigo-400 rounded-t-lg transition-all duration-300 group-hover:shadow-md"
                  ></div>
                </div>

                <span className="text-xs font-medium text-slate-500">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-5">
          <span className="w-3 h-3 bg-blue-500 rounded-sm"></span>

          <span className="text-xs text-slate-500">Revenue Performance</span>
        </div>
      </div>

      {/* Bottom Sections */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top Selling Products */}

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-7">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Top Selling Products
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Best performing products
              </p>
            </div>

            <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-bold">
              Top 4
            </span>
          </div>

          <div className="space-y-7">
            {products.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 font-bold">
                      {index + 1}
                    </div>

                    <h3 className="font-semibold text-slate-700">
                      {item.name}
                    </h3>
                  </div>

                  <span className="text-slate-500 text-sm font-semibold whitespace-nowrap">
                    {item.sales} Sales
                  </span>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    style={{ width: item.percent }}
                    className={`${item.color} h-3 rounded-full transition-all duration-500`}
                  ></div>
                </div>

                <p className="text-right text-xs text-slate-400 mt-1">
                  {item.percent}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm min-w-0">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-800">Recent Orders</h2>

            <p className="text-sm text-slate-500 mt-1">
              Latest customer transactions
            </p>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[450px] text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="p-3 rounded-l-lg">Order ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3 rounded-r-lg">Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-slate-100 hover:bg-blue-50/50 transition"
                  >
                    <td className="p-3 text-sm font-bold text-blue-700 whitespace-nowrap">
                      {item.id}
                    </td>

                    <td className="p-3 text-sm font-medium text-slate-700">
                      {item.customer}
                    </td>

                    <td className="p-3 text-sm font-semibold text-slate-800 whitespace-nowrap">
                      {item.amount}
                    </td>

                    <td className="p-3">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap
                                                ${
                                                  item.status === "Completed"
                                                    ? "bg-green-100 text-green-700"
                                                    : item.status === "Pending"
                                                      ? "bg-yellow-100 text-yellow-700"
                                                      : "bg-red-100 text-red-700"
                                                }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 mt-4 pt-4 flex justify-between items-center">
            <span className="text-xs text-slate-500">
              Showing recent orders
            </span>

            <span className="text-xs font-bold text-blue-600">
              {orders.length} Orders
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hoc(SalesOverview);
