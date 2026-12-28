import Hoc from "@/Hoc/Hoc";
import React, { useState } from "react";

function Reports() {
  let [filter, setFilter] = useState("Monthly");
  let [reportType, setReportType] = useState("All");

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
      title: "Total Orders",
      value: "1,250",
      growth: "+8.2%",
      icon: "▣",
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Total Customers",
      value: "850",
      growth: "+15.3%",
      icon: "👥",
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      title: "Total Profit",
      value: "₹45,000",
      growth: "+5.4%",
      icon: "↗",
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
  ];

  let revenue = [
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

  let products = [
    { name: "Laptop", sales: 450, percent: "90%", color: "bg-blue-600" },
    { name: "Mobile", sales: 380, percent: "75%", color: "bg-purple-600" },
    { name: "Headphones", sales: 250, percent: "50%", color: "bg-green-600" },
    { name: "Keyboard", sales: 180, percent: "35%", color: "bg-orange-500" },
  ];

  let reports = [
    {
      id: "#REP101",
      name: "Sales Report",
      date: "12 Dec 2026",
      type: "Sales",
      amount: "₹45,000",
      status: "Completed",
    },
    {
      id: "#REP102",
      name: "Payment Report",
      date: "11 Dec 2026",
      type: "Payment",
      amount: "₹25,000",
      status: "Completed",
    },
    {
      id: "#REP103",
      name: "Customer Report",
      date: "10 Dec 2026",
      type: "Customer",
      amount: "850",
      status: "Pending",
    },
    {
      id: "#REP104",
      name: "Product Report",
      date: "09 Dec 2026",
      type: "Product",
      amount: "₹15,000",
      status: "Completed",
    },
    {
      id: "#REP105",
      name: "Sales Report",
      date: "08 Dec 2026",
      type: "Sales",
      amount: "₹35,000",
      status: "Pending",
    },
  ];

  let filteredReports =
    reportType === "All"
      ? reports
      : reports.filter((item) => item.type === reportType);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Page Header */}

      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / REPORTS
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Reports Dashboard
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Analyze business performance and manage your reports.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>

              <span className="text-xs font-medium text-white">
                Business Reports
              </span>
            </div>
          </div>

          <button
            onClick={() => alert("Generate Report Clicked")}
            className="bg-white text-blue-700 px-5 py-3 rounded-xl font-bold hover:bg-blue-50 transition shadow-md w-full sm:w-auto"
          >
            + Generate Report
          </button>
        </div>
      </div>

      {/* Date Filters */}

      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center">
            <span className="font-bold">▦</span>
          </div>

          <div>
            <h2 className="font-bold text-slate-800">Report Filters</h2>

            <p className="text-xs text-slate-500">
              Select your report period and date range.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">
              Report Period
            </label>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
            >
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Yearly</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">
              Start Date
            </label>

            <input
              type="date"
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">
              End Date
            </label>

            <input
              type="date"
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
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
            <div className="flex justify-between items-center gap-3">
              <h2 className="text-slate-500 font-semibold text-sm">
                {item.title}
              </h2>

              <div
                className={`${item.bg} ${item.color} w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-xl font-bold`}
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

      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Revenue Analytics
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Monthly business revenue performance
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Total Revenue</p>

            <h2 className="text-2xl font-bold text-blue-600">₹85,450</h2>
          </div>
        </div>

        {/* Revenue Chart */}

        <div className="w-full overflow-x-auto">
          <div className="flex items-end justify-between gap-3 h-64 min-w-[550px] border-b border-l border-slate-200 p-3">
            {revenue.map((item, index) => (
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

        <div className="flex justify-center items-center gap-2 mt-5">
          <span className="w-3 h-3 bg-blue-500 rounded-sm"></span>

          <span className="text-xs text-slate-500">Revenue Performance</span>
        </div>
      </div>

      {/* Bottom Sections */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top Selling Products */}

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-slate-800">
              Top Selling Products
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Best performing products
            </p>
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

                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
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

        {/* Report Categories */}

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-slate-800">
              Report Categories
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Available business reports
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                name: "Sales Report",
                icon: "📊",
                color: "bg-blue-50 border-blue-100",
              },
              {
                name: "Payment Report",
                icon: "💳",
                color: "bg-green-50 border-green-100",
              },
              {
                name: "Customer Report",
                icon: "👥",
                color: "bg-purple-50 border-purple-100",
              },
              {
                name: "Product Report",
                icon: "📦",
                color: "bg-orange-50 border-orange-100",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`${item.color} border p-5 rounded-xl text-center hover:shadow-md transition`}
              >
                <div className="text-3xl mb-3">{item.icon}</div>

                <h3 className="font-semibold text-slate-700 text-sm">
                  {item.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Reports */}

      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Recent Reports</h2>

            <p className="text-sm text-slate-500 mt-1">
              View and manage generated reports.
            </p>
          </div>

          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="w-full sm:w-48 border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500 bg-white"
          >
            <option value="All">All Reports</option>
            <option value="Sales">Sales</option>
            <option value="Payment">Payment</option>
            <option value="Customer">Customer</option>
            <option value="Product">Product</option>
          </select>
        </div>

        {/* Reports Table */}

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 rounded-l-lg">Report ID</th>
                <th className="p-4">Report Name</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 rounded-r-lg">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-slate-100 hover:bg-blue-50/50 transition"
                >
                  <td className="p-4 font-bold text-blue-700 whitespace-nowrap">
                    {item.id}
                  </td>

                  <td className="p-4 font-semibold text-slate-700 whitespace-nowrap">
                    {item.name}
                  </td>

                  <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                    {item.date}
                  </td>

                  <td className="p-4 font-semibold text-slate-800 whitespace-nowrap">
                    {item.amount}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap
                                            ${
                                              item.status === "Completed"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-yellow-100 text-yellow-700"
                                            }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => alert(`Viewing ${item.name}`)}
                      className="text-blue-600 font-bold hover:text-blue-800 hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-10 text-center">
                    <div className="text-3xl mb-2">📊</div>

                    <p className="font-semibold text-slate-700">
                      No Reports Found
                    </p>

                    <p className="text-sm text-slate-400 mt-1">
                      Try selecting another report category.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 mt-4 pt-4 flex justify-between items-center">
          <span className="text-xs text-slate-500">Showing reports</span>

          <span className="text-xs font-bold text-blue-600">
            {filteredReports.length} Reports
          </span>
        </div>
      </div>

      {/* Export Reports */}

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 sm:p-6 rounded-2xl">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Export Reports</h2>

            <p className="text-sm text-slate-500 mt-1">
              Download your business reports.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => alert("PDF Export Clicked")}
              className="bg-red-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-red-700 transition shadow-sm"
            >
              ↓ Export PDF
            </button>

            <button
              onClick={() => alert("Excel Export Clicked")}
              className="bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 transition shadow-sm"
            >
              ↓ Export Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hoc(Reports);
