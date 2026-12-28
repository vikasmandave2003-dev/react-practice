import Hoc from "@/Hoc/Hoc";
import React, { useState } from "react";

function Payment() {
  let [filter, setFilter] = useState("All");

  let payments = [
    {
      id: "#PAY101",
      customer: "Rahul Sharma",
      date: "12 Dec 2026",
      method: "UPI",
      amount: "₹5,000",
      status: "Success",
    },
    {
      id: "#PAY102",
      customer: "Amit Patel",
      date: "11 Dec 2026",
      method: "Credit Card",
      amount: "₹8,500",
      status: "Pending",
    },
    {
      id: "#PAY103",
      customer: "Priya Shah",
      date: "10 Dec 2026",
      method: "Net Banking",
      amount: "₹2,500",
      status: "Success",
    },
    {
      id: "#PAY104",
      customer: "Vijay Kumar",
      date: "09 Dec 2026",
      method: "UPI",
      amount: "₹3,500",
      status: "Failed",
    },
    {
      id: "#PAY105",
      customer: "Neha Patel",
      date: "08 Dec 2026",
      method: "Debit Card",
      amount: "₹7,000",
      status: "Success",
    },
  ];

  let filteredPayments =
    filter === "All"
      ? payments
      : payments.filter((item) => item.status === filter);

  let cards = [
    {
      title: "Total Payments",
      value: "₹85,450",
      icon: "₹",
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Successful Payments",
      value: "₹65,000",
      icon: "✓",
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Pending Payments",
      value: "₹15,450",
      icon: "◷",
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
    {
      title: "Failed Payments",
      value: "₹5,000",
      icon: "✕",
      color: "text-red-600",
      bg: "bg-red-100",
    },
  ];

  let methods = [
    {
      name: "UPI Payment",
      icon: "📱",
      desc: "Pay using UPI apps",
      color: "bg-blue-50 border-blue-100",
    },
    {
      name: "Credit Card",
      icon: "💳",
      desc: "Visa / Mastercard",
      color: "bg-purple-50 border-purple-100",
    },
    {
      name: "Debit Card",
      icon: "💳",
      desc: "Bank debit card",
      color: "bg-green-50 border-green-100",
    },
    {
      name: "Net Banking",
      icon: "🏦",
      desc: "Direct bank transfer",
      color: "bg-orange-50 border-orange-100",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Page Header */}

      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / PAYMENTS
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Payment Management
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Manage transactions, payment methods and payment history.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>

              <span className="text-xs font-medium text-white">
                Payment Overview
              </span>
            </div>
          </div>

          <button
            onClick={() => alert("Add Payment Clicked")}
            className="bg-white text-blue-700 px-5 py-3 rounded-xl font-bold hover:bg-blue-50 transition shadow-md w-full sm:w-auto"
          >
            + Add Payment
          </button>
        </div>
      </div>

      {/* Payment Summary Cards */}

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

            <p className="text-xs text-slate-400 mt-3">Payment summary</p>
          </div>
        ))}
      </div>

      {/* Payment Methods */}

      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">Payment Methods</h2>

          <p className="text-sm text-slate-500 mt-1">
            Available payment options for customers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {methods.map((item, index) => (
            <div
              key={index}
              className={`${item.color} border p-5 rounded-2xl hover:shadow-md hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm mb-4">
                {item.icon}
              </div>

              <h3 className="font-bold text-slate-800">{item.name}</h3>

              <p className="text-sm text-slate-500 mt-1">{item.desc}</p>

              <div className="flex items-center gap-2 mt-4">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>

                <span className="text-xs font-semibold text-green-700">
                  Available
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}

      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm min-w-0">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Transaction History
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              View and manage all recent payments.
            </p>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full sm:w-48 border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
          >
            <option value="All">All Payments</option>
            <option value="Success">Success</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        {/* Transaction Table */}

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 rounded-l-lg">Payment ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Method</th>
                <th className="p-4">Amount</th>
                <th className="p-4 rounded-r-lg">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-slate-100 hover:bg-blue-50/50 transition"
                >
                  <td className="p-4 font-bold text-blue-700 whitespace-nowrap">
                    {item.id}
                  </td>

                  <td className="p-4 font-semibold text-slate-700 whitespace-nowrap">
                    {item.customer}
                  </td>

                  <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                    {item.date}
                  </td>

                  <td className="p-4 text-sm text-slate-600 whitespace-nowrap">
                    {item.method}
                  </td>

                  <td className="p-4 font-bold text-slate-800 whitespace-nowrap">
                    {item.amount}
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap
                                            ${
                                              item.status === "Success"
                                                ? "bg-green-100 text-green-700"
                                                : item.status === "Pending"
                                                  ? "bg-yellow-100 text-yellow-700"
                                                  : "bg-red-100 text-red-700"
                                            }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full
                                                ${
                                                  item.status === "Success"
                                                    ? "bg-green-500"
                                                    : item.status === "Pending"
                                                      ? "bg-yellow-500"
                                                      : "bg-red-500"
                                                }`}
                      ></span>

                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-10 text-center">
                    <div className="text-3xl mb-2">💳</div>

                    <p className="font-semibold text-slate-700">
                      No Payments Found
                    </p>

                    <p className="text-sm text-slate-400 mt-1">
                      Try selecting another payment status.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}

        <div className="border-t border-slate-100 mt-4 pt-4 flex justify-between items-center">
          <span className="text-xs text-slate-500">Showing transactions</span>

          <span className="text-xs font-bold text-blue-600">
            {filteredPayments.length} Payments
          </span>
        </div>
      </div>

      {/* Payment Security Section */}

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 sm:p-6 rounded-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm">
            🔒
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Secure Payment Management
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Keep track of transactions and monitor payment statuses from one
              place.
            </p>
          </div>

          <div className="sm:ml-auto">
            <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg text-xs font-bold">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Dashboard Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hoc(Payment);
