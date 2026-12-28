import React, { useState, useEffect } from "react";
import Hoc from "@/Hoc/Hoc";

function AllCategories() {
  // Unique ID
  const generateId = () => crypto.randomUUID();

  // Initial Categories
  const initialCategories = [
    {
      id: generateId(),
      name: "Men Fashion",
      description: "All men fashion products",
      image: "",
      status: "Active",
    },
    {
      id: generateId(),
      name: "Women Fashion",
      description: "All women fashion products",
      image: "",
      status: "Active",
    },
    {
      id: generateId(),
      name: "Footwear",
      description: "Shoes and sandals",
      image: "",
      status: "Active",
    },
    {
      id: generateId(),
      name: "Accessories",
      description: "Fashion accessories",
      image: "",
      status: "Inactive",
    },
  ];

  // LocalStorage
  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem("categories");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (error) {
      console.log("Storage Error:", error);
    }

    return initialCategories;
  });

  const [obj, setObj] = useState({
    name: "",
    description: "",
    image: "",
    status: "Active",
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Save LocalStorage
  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  // Input Change
  const inputChange = (e) => {
    const { name, value } = e.target;

    setObj((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Image Upload
  const imageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setObj((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Reset Form
  const resetForm = () => {
    setObj({
      name: "",
      description: "",
      image: "",
      status: "Active",
    });

    setEditId(null);
  };

  // Add Category
  const addCategory = (e) => {
    e.preventDefault();

    const newCategory = {
      id: generateId(),
      name: obj.name.trim(),
      description: obj.description.trim(),
      image: obj.image,
      status: obj.status,
    };

    setCategories((prev) => [...prev, newCategory]);

    resetForm();
    setShowForm(false);
    setSearch("");
  };

  // Edit Category
  const editCategory = (id) => {
    const selected = categories.find((item) => item.id === id);

    if (!selected) return;

    setObj({
      name: selected.name,
      description: selected.description,
      image: selected.image,
      status: selected.status,
    });

    setEditId(id);
    setShowForm(true);
  };

  // Update Category
  const updateCategory = (e) => {
    e.preventDefault();

    const updatedCategory = {
      id: editId,
      name: obj.name.trim(),
      description: obj.description.trim(),
      image: obj.image,
      status: obj.status,
    };

    setCategories((prev) =>
      prev.map((item) => (item.id === editId ? updatedCategory : item)),
    );

    resetForm();
    setShowForm(false);
    setSearch("");
  };

  // Submit Form
  const handleSubmit = (e) => {
    if (editId !== null) {
      updateCategory(e);
    } else {
      addCategory(e);
    }
  };

  // Delete Category
  const deleteCategory = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmDelete) return;

    setCategories((prev) => prev.filter((item) => item.id !== id));

    if (editId === id) {
      resetForm();
      setShowForm(false);
    }
  };

  // Search + Filter
  const filteredCategories = categories
    .filter((item) =>
      item.name.toLowerCase().includes(search.trim().toLowerCase()),
    )
    .filter((item) =>
      statusFilter === "All" ? true : item.status === statusFilter,
    );

  // Summary
  const totalCategories = categories.length;

  const activeCategories = categories.filter(
    (item) => item.status === "Active",
  ).length;

  const inactiveCategories = categories.filter(
    (item) => item.status === "Inactive",
  ).length;

  // Open Add Form
  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / CATEGORIES
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Categories Management
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Manage, organize and monitor your product categories.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>

              <span className="text-xs font-medium text-white">
                {categories.length} Total Categories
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
                Add New Category
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Total Categories */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Categories
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {totalCategories}
              </h2>

              <p className="text-xs text-blue-600 mt-2 font-medium">
                All product categories
              </p>
            </div>

            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <icon name="layout-grid" size="2xl" />
            </div>
          </div>
        </div>

        {/* Active Categories */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Active Categories
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {activeCategories}
              </h2>

              <p className="text-xs text-green-600 mt-2 font-medium">
                Currently active
              </p>
            </div>

            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
              <icon name="check-circle" size="2xl" />
            </div>
          </div>
        </div>

        {/* Inactive Categories */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Inactive Categories
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {inactiveCategories}
              </h2>

              <p className="text-xs text-red-600 mt-2 font-medium">
                Currently inactive
              </p>
            </div>

            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
              <icon name="circle-x" size="2xl" />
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
                {editId !== null ? "Edit Category" : "Add New Category"}
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Enter category details below.
              </p>
            </div>

            <div className="w-11 h-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <icon name="folder" size="xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Category Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter category name"
                value={obj.name}
                onChange={inputChange}
                required
                className="border border-slate-300 p-3 rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category Status
              </label>

              <select
                name="status"
                value={obj.status}
                onChange={inputChange}
                className="border border-slate-300 p-3 rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category Description
              </label>

              <textarea
                name="description"
                placeholder="Enter category description"
                value={obj.description}
                onChange={inputChange}
                required
                rows="3"
                className="border border-slate-300 p-3 rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Image Upload */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={imageChange}
                className="border border-slate-300 p-3 rounded-xl w-full text-sm"
              />
            </div>
          </div>

          {/* Image Preview */}
          {obj.image && (
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-3">
                Category Image Preview
              </p>

              <div className="relative w-32 h-32">
                <img
                  src={obj.image}
                  alt="Category Preview"
                  className="w-full h-full object-cover rounded-xl border border-slate-200"
                />

                <button
                  type="button"
                  onClick={() => setObj((prev) => ({ ...prev, image: "" }))}
                  className="absolute -top-2 -right-2 bg-red-500 text-white w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                  title="Remove Image"
                >
                  <icon name="x" size="xs" />
                </button>
              </div>
            </div>
          )}

          {/* Form Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md shadow-blue-100"
            >
              <icon name="check" size="sm" />
              {editId !== null ? "Update Category" : "Save Category"}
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

      {/* Search + Filter */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Category Directory
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Search and filter your product categories.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-slate-300 p-3 rounded-xl w-full sm:w-72 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-slate-300 p-3 rounded-xl w-full sm:w-48 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="All">All Categories</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-800">All Categories</h2>

            <p className="text-sm text-slate-500 mt-1">
              View and manage all your product categories.
            </p>
          </div>

          <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold w-fit">
            {filteredCategories.length} Categories
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="p-4 font-semibold">Category ID</th>
                <th className="p-4 font-semibold">Image</th>
                <th className="p-4 font-semibold">Category Name</th>
                <th className="p-4 font-semibold">Description</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 hover:bg-blue-50/40 transition"
                  >
                    {/* Category ID */}
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-semibold">
                        #{item.id.slice(0, 8)}
                      </span>
                    </td>

                    {/* Image */}
                    <td className="p-4">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-xl border border-slate-200"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                          <icon name="package" size="xl" />
                        </div>
                      )}
                    </td>

                    {/* Category Name */}
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">
                        {item.name}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        Product Category
                      </p>
                    </td>

                    {/* Description */}
                    <td className="p-4">
                      <p className="text-sm text-slate-600 max-w-xs">
                        {item.description}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                          item.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.status === "Active"
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        ></span>

                        {item.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => editCategory(item.id)}
                          className="flex items-center gap-1.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                        >
                          <icon name="pencil" size="xs" />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteCategory(item.id)}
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
                  <td colSpan="6" className="text-center p-12">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center">
                        <icon name="folder" size="2xl" color="secondary" />
                      </div>

                      <h3 className="font-semibold text-slate-700">
                        No Categories Found
                      </h3>

                      <p className="text-sm text-slate-500">
                        Try another search or change the status filter.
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
            Showing {filteredCategories.length} of {categories.length}{" "}
            categories
          </p>

          <p className="text-xs text-slate-400">Category Management</p>
        </div>
      </div>
    </div>
  );
}

export default Hoc(AllCategories);
