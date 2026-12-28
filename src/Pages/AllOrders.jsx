import Hoc from "@/Hoc/Hoc";
import React, { useState, useEffect } from "react";

function AllOrders() {
  const generateId = () => crypto.randomUUID();

  const initialOrders = [
    {
      id: generateId(),
      customer: "Rahul Sharma",
      product: "Men T-Shirt",
      date: "2026-12-20",
      amount: 500,
      payment: "Paid",
      status: "Delivered",
    },
    {
      id: generateId(),
      customer: "Priya Patel",
      product: "Women Dress",
      date: "2026-12-21",
      amount: 1200,
      payment: "Pending",
      status: "Processing",
    },
    {
      id: generateId(),
      customer: "Amit Verma",
      product: "Shoes",
      date: "2026-12-22",
      amount: 2000,
      payment: "Paid",
      status: "Shipped",
    },
  ];

  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("orders");

      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders);
        if (Array.isArray(parsedOrders)) return parsedOrders;
      }
    } catch (error) {
      console.log("LocalStorage Error:", error);
    }

    return initialOrders;
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [obj, setObj] = useState({
    customer: "",
    product: "",
    date: "",
    amount: "",
    payment: "Pending",
    status: "Pending",
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const inputChange = (e) => {
    const { name, value } = e.target;

    setObj((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setObj({
      customer: "",
      product: "",
      date: "",
      amount: "",
      payment: "Pending",
      status: "Pending",
    });

    setEditId(null);
  };

  const addOrder = (e) => {
    e.preventDefault();

    const newOrder = {
      id: generateId(),
      customer: obj.customer.trim(),
      product: obj.product.trim(),
      date: obj.date,
      amount: Number(obj.amount),
      payment: obj.payment,
      status: obj.status,
    };

    setOrders((prev) => [...prev, newOrder]);

    resetForm();
    setShowForm(false);
    setSearch("");
    setStatusFilter("All");
    setPaymentFilter("All");
  };

  const editOrder = (id) => {
    const selectedOrder = orders.find((item) => item.id === id);

    if (!selectedOrder) return;

    setObj({
      customer: selectedOrder.customer,
      product: selectedOrder.product,
      date: selectedOrder.date,
      amount: selectedOrder.amount,
      payment: selectedOrder.payment,
      status: selectedOrder.status,
    });

    setEditId(id);
    setShowForm(true);
  };

  const updateOrder = (e) => {
    e.preventDefault();

    const updatedOrder = {
      id: editId,
      customer: obj.customer.trim(),
      product: obj.product.trim(),
      date: obj.date,
      amount: Number(obj.amount),
      payment: obj.payment,
      status: obj.status,
    };

    setOrders((prev) =>
      prev.map((item) => (item.id === editId ? updatedOrder : item)),
    );

    resetForm();
    setShowForm(false);
    setSearch("");
    setStatusFilter("All");
    setPaymentFilter("All");
  };

  const handleSubmit = (e) => {
    if (editId !== null) {
      updateOrder(e);
    } else {
      addOrder(e);
    }
  };

  const filteredOrders = orders
    .filter(
      (item) =>
        item.customer.toLowerCase().includes(search.trim().toLowerCase()) ||
        item.product.toLowerCase().includes(search.trim().toLowerCase()) ||
        item.id.toLowerCase().includes(search.trim().toLowerCase()),
    )
    .filter((item) =>
      statusFilter === "All" ? true : item.status === statusFilter,
    )
    .filter((item) =>
      paymentFilter === "All" ? true : item.payment === paymentFilter,
    );

  const deleteOrder = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmDelete) return;

    setOrders((prev) => prev.filter((item) => item.id !== id));

    if (editId === id) {
      resetForm();
      setShowForm(false);
    }
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Shipped":
        return "bg-blue-100 text-blue-700";

      case "Processing":
        return "bg-yellow-100 text-yellow-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (item) => item.status === "Pending",
  ).length;

  const deliveredOrders = orders.filter(
    (item) => item.status === "Delivered",
  ).length;

  const totalRevenue = orders
    .filter((item) => item.payment === "Paid")
    .reduce((total, item) => total + Number(item.amount), 0);

  const cards = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: "📦",
      color: "text-blue-600",
      bg: "bg-blue-100",
      desc: "All orders received",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: "⏳",
      color: "text-yellow-600",
      bg: "bg-yellow-100",
      desc: "Orders waiting for action",
    },
    {
      title: "Delivered Orders",
      value: deliveredOrders,
      icon: "✓",
      color: "text-green-600",
      bg: "bg-green-100",
      desc: "Successfully delivered",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: "₹",
      color: "text-indigo-600",
      bg: "bg-indigo-100",
      desc: "Revenue from paid orders",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Page Header */}

      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / ORDERS
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Orders Management
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Track customer orders, manage deliveries and monitor payments.
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-medium text-white">
                📦 {totalOrders} Total Orders
              </span>

              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-medium text-white">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Order Management Active
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (showForm) {
                resetForm();
                setShowForm(false);
              } else {
                openAddForm();
              }
            }}
            className="bg-white text-blue-700 px-5 py-3 rounded-xl font-bold hover:bg-blue-50 transition shadow-md w-full sm:w-auto"
          >
            {showForm ? "Close Form" : "+ Add New Order"}
          </button>
        </div>
      </div>

      {/* Order Summary Cards */}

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

            <p className="text-xs text-slate-400 mt-3">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Add / Edit Form */}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm space-y-6"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-800">
              {editId !== null ? "Edit Order" : "Create New Order"}
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Enter customer and order details below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Customer Name
              </label>

              <input
                type="text"
                name="customer"
                placeholder="Enter customer name"
                value={obj.customer}
                onChange={inputChange}
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Product Name
              </label>

              <input
                type="text"
                name="product"
                placeholder="Enter product name"
                value={obj.product}
                onChange={inputChange}
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Order Date
              </label>

              <input
                type="date"
                name="date"
                value={obj.date}
                onChange={inputChange}
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Total Amount (₹)
              </label>

              <input
                type="number"
                name="amount"
                placeholder="Enter total amount"
                value={obj.amount}
                onChange={inputChange}
                min="1"
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Payment Status
              </label>

              <select
                name="payment"
                value={obj.payment}
                onChange={inputChange}
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              >
                <option value="Pending">Payment Pending</option>
                <option value="Paid">Paid</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Order Status
              </label>

              <select
                name="status"
                value={obj.status}
                onChange={inputChange}
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              {editId !== null ? "Update Order" : "Save Order"}
            </button>

            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowForm(false);
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-semibold transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search + Filters */}

      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Order Records</h2>

            <p className="text-sm text-slate-500 mt-1">
              Search and filter your customer orders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:w-3/4">
            <input
              type="text"
              placeholder="🔍 Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-3 rounded-xl text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Order Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-3 rounded-xl text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Payment Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}

      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm min-w-0">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">All Orders</h2>

            <p className="text-sm text-slate-500 mt-1">
              Manage and monitor all your orders.
            </p>
          </div>

          <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold w-fit">
            {filteredOrders.length} Orders Found
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 rounded-l-lg">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Product</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Order Status</th>
                <th className="p-4 rounded-r-lg">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-100 hover:bg-blue-50/50 transition"
                >
                  <td className="p-4 font-bold text-blue-700 whitespace-nowrap">
                    #{item.id.slice(0, 8)}
                  </td>

                  <td className="p-4 font-semibold text-slate-700 whitespace-nowrap">
                    {item.customer}
                  </td>

                  <td className="p-4 text-sm text-slate-600 whitespace-nowrap">
                    {item.product}
                  </td>

                  <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                    {item.date}
                  </td>

                  <td className="p-4 font-bold text-slate-800 whitespace-nowrap">
                    ₹{Number(item.amount).toLocaleString("en-IN")}
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
                        item.payment === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.payment === "Paid"
                            ? "bg-green-500"
                            : "bg-yellow-500"
                        }`}
                      ></span>
                      {item.payment}
                    </span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-flex px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${getStatusClass(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => editOrder(item.id)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-2 rounded-lg text-sm font-semibold transition"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteOrder(item.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm font-semibold transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="8" className="p-10 text-center">
                    <div className="text-4xl mb-2">📦</div>

                    <p className="font-semibold text-slate-700">
                      No Orders Found
                    </p>

                    <p className="text-sm text-slate-400 mt-1">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 mt-4 pt-4 flex justify-between items-center">
          <span className="text-xs text-slate-500">
            Showing {filteredOrders.length} of {totalOrders} orders
          </span>

          <span className="text-xs font-bold text-blue-600">
            {filteredOrders.length} Orders
          </span>
        </div>
      </div>

      {/* Order Management Security */}

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 sm:p-6 rounded-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm">
            📦
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Order Management Overview
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Manage customer orders, track delivery progress and monitor
              payment status from one place.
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

export default Hoc(AllOrders);
