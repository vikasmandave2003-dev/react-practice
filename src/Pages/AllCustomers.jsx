import Hoc from "@/Hoc/Hoc";
import React, { useState, useEffect } from "react";

function AllCustomers() {
  // Generate Unique ID
  const generateId = () => crypto.randomUUID();

  // Initial Customers
  const initialCustomers = [
    {
      id: generateId(),
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      address: "Surat, Gujarat",
      totalOrders: 5,
      totalSpent: 5000,
    },
    {
      id: generateId(),
      name: "Priya Patel",
      email: "priya@gmail.com",
      phone: "9876543211",
      address: "Ahmedabad, Gujarat",
      totalOrders: 3,
      totalSpent: 3500,
    },
    {
      id: generateId(),
      name: "Amit Verma",
      email: "amit@gmail.com",
      phone: "9876543212",
      address: "Mumbai, Maharashtra",
      totalOrders: 8,
      totalSpent: 9000,
    },
  ];

  // Customers from LocalStorage
  const [customers, setCustomers] = useState(() => {
    try {
      const savedCustomers = localStorage.getItem("customers");

      if (savedCustomers) {
        const parsedCustomers = JSON.parse(savedCustomers);

        if (Array.isArray(parsedCustomers)) {
          return parsedCustomers;
        }
      }
    } catch (error) {
      console.log("LocalStorage Error:", error);
    }

    return initialCustomers;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  // Form Object
  const [obj, setObj] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    totalOrders: "",
    totalSpent: "",
  });

  // Save Customers in LocalStorage
  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  // Input Change
  const inputChange = (e) => {
    const { name, value } = e.target;

    setObj((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset Form
  const resetForm = () => {
    setObj({
      name: "",
      email: "",
      phone: "",
      address: "",
      totalOrders: "",
      totalSpent: "",
    });

    setEditId(null);
  };

  // Add Customer
  const addCustomer = (e) => {
    e.preventDefault();

    const newCustomer = {
      id: generateId(),
      name: obj.name.trim(),
      email: obj.email.trim(),
      phone: obj.phone.trim(),
      address: obj.address.trim(),
      totalOrders: Number(obj.totalOrders),
      totalSpent: Number(obj.totalSpent),
    };

    setCustomers((prev) => [...prev, newCustomer]);

    resetForm();
    setShowForm(false);
    setSearch("");
  };

  // Edit Customer
  const editCustomer = (id) => {
    const selectedCustomer = customers.find((item) => item.id === id);

    if (!selectedCustomer) return;

    setObj({
      name: selectedCustomer.name,
      email: selectedCustomer.email,
      phone: selectedCustomer.phone,
      address: selectedCustomer.address,
      totalOrders: selectedCustomer.totalOrders,
      totalSpent: selectedCustomer.totalSpent,
    });

    setEditId(id);
    setShowForm(true);
  };

  // Update Customer
  const updateCustomer = (e) => {
    e.preventDefault();

    const updatedCustomer = {
      id: editId,
      name: obj.name.trim(),
      email: obj.email.trim(),
      phone: obj.phone.trim(),
      address: obj.address.trim(),
      totalOrders: Number(obj.totalOrders),
      totalSpent: Number(obj.totalSpent),
    };

    setCustomers((prev) =>
      prev.map((item) => (item.id === editId ? updatedCustomer : item)),
    );

    resetForm();
    setShowForm(false);
    setSearch("");
  };

  // Form Submit
  const handleSubmit = (e) => {
    if (editId !== null) {
      updateCustomer(e);
    } else {
      addCustomer(e);
    }
  };

  // Search Customer
  const filteredCustomers = customers.filter(
    (item) =>
      item.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.email.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.phone.includes(search.trim()),
  );

  // Delete Customer
  const deleteCustomer = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );

    if (!confirmDelete) return;

    setCustomers((prev) => prev.filter((item) => item.id !== id));

    if (editId === id) {
      resetForm();
      setShowForm(false);
    }
  };

  // Open Add Form
  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  // Summary
  const totalCustomers = customers.length;

  const totalOrders = customers.reduce(
    (total, item) => total + Number(item.totalOrders),
    0,
  );

  const totalRevenue = customers.reduce(
    (total, item) => total + Number(item.totalSpent),
    0,
  );

  // Currency Format
  const formatCurrency = (amount) => {
    return Number(amount).toLocaleString("en-IN");
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / CUSTOMERS
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Customers Management
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Manage, track and organize your store customers.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>

              <span className="text-xs font-medium text-white">
                {customers.length} Total Customers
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
            className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-5 py-3 rounded-xl shadow-md transition duration-200"
          >
            {showForm ? (
              <span className="flex items-center gap-2">
                <icon name="x" size="sm" />
                Close Form
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <icon name="plus" size="sm" />
                Add New Customer
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Total Customers */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Customers
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {totalCustomers}
              </h2>

              <p className="text-xs text-green-600 mt-2 font-medium">
                All registered customers
              </p>
            </div>

            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <icon name="users" size="2xl" />
            </div>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Orders</p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {totalOrders}
              </h2>

              <p className="text-xs text-blue-600 mt-2 font-medium">
                Orders from all customers
              </p>
            </div>

            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
              <icon name="shopping-bag" size="2xl" />
            </div>
          </div>
        </div>

        {/* Total Spending */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Customer Spending
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                ₹{formatCurrency(totalRevenue)}
              </h2>

              <p className="text-xs text-green-600 mt-2 font-medium">
                Combined customer spending
              </p>
            </div>

            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
              <icon name="wallet" size="2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {editId !== null ? "Edit Customer" : "Add New Customer"}
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Enter customer information below.
              </p>
            </div>

            <div className="w-11 h-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <icon name="user-round" size="xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Customer Name
              </label>

              <div className="relative">
                <icon
                  name="user-round"
                  size="sm"
                  color="secondary"
                  id="customer-name-icon"
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter customer name"
                  value={obj.name}
                  onChange={inputChange}
                  required
                  className="w-full border border-slate-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={obj.email}
                onChange={inputChange}
                required
                className="w-full border border-slate-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter 10 digit phone number"
                value={obj.phone}
                onChange={inputChange}
                pattern="[0-9]{10}"
                maxLength="10"
                required
                className="w-full border border-slate-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Customer Address
              </label>

              <input
                type="text"
                name="address"
                placeholder="Enter customer address"
                value={obj.address}
                onChange={inputChange}
                required
                className="w-full border border-slate-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Total Orders */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Total Orders
              </label>

              <input
                type="number"
                name="totalOrders"
                placeholder="Enter total orders"
                value={obj.totalOrders}
                onChange={inputChange}
                min="0"
                required
                className="w-full border border-slate-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Total Spent */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Total Spent (₹)
              </label>

              <input
                type="number"
                name="totalSpent"
                placeholder="Enter total spending"
                value={obj.totalSpent}
                onChange={inputChange}
                min="0"
                required
                className="w-full border border-slate-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Form Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md shadow-blue-100"
            >
              <icon name="check" size="sm" />
              {editId !== null ? "Update Customer" : "Save Customer"}
            </button>

            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowForm(false);
              }}
              className="flex items-center justify-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-semibold hover:bg-slate-200 transition"
            >
              <icon name="x" size="sm" />
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search Section */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Customer Directory
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Search customers by name, email or phone.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-300 rounded-xl pl-4 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-800">All Customers</h2>

            <p className="text-sm text-slate-500 mt-1">
              View and manage your customer records.
            </p>
          </div>

          <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold w-fit">
            {filteredCustomers.length} Customers
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="p-4 font-semibold">Customer ID</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Contact</th>
                <th className="p-4 font-semibold">Address</th>
                <th className="p-4 font-semibold">Orders</th>
                <th className="p-4 font-semibold">Total Spent</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 hover:bg-blue-50/40 transition"
                  >
                    {/* Customer ID */}
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-semibold">
                        #{item.id.slice(0, 8)}
                      </span>
                    </td>

                    {/* Customer Name */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                          {item.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {item.name}
                          </p>

                          <p className="text-xs text-slate-500 mt-1">
                            Customer
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="p-4">
                      <p className="text-sm text-slate-700">{item.email}</p>

                      <p className="text-xs text-slate-500 mt-1">
                        {item.phone}
                      </p>
                    </td>

                    {/* Address */}
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <icon name="map-pin" size="xs" color="secondary" />
                        {item.address}
                      </div>
                    </td>

                    {/* Orders */}
                    <td className="p-4">
                      <span className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg text-xs font-semibold">
                        {item.totalOrders} Orders
                      </span>
                    </td>

                    {/* Total Spent */}
                    <td className="p-4">
                      <span className="font-bold text-green-600">
                        ₹{formatCurrency(item.totalSpent)}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => editCustomer(item.id)}
                          className="flex items-center gap-1.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                        >
                          <icon name="pencil" size="xs" />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteCustomer(item.id)}
                          className="flex items-center gap-1.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                        >
                          <icon name="trash-2" size="xs" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center p-12">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center">
                        <icon name="users" size="2xl" color="secondary" />
                      </div>

                      <h3 className="font-semibold text-slate-700">
                        No Customers Found
                      </h3>

                      <p className="text-sm text-slate-500">
                        Try searching with another name, email or phone.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row sm:justify-between gap-2">
          <p className="text-sm text-slate-500">
            Showing {filteredCustomers.length} of {customers.length} customers
          </p>

          <p className="text-xs text-slate-400">Customer Management</p>
        </div>
      </div>
    </div>
  );
}

export default Hoc(AllCustomers);
