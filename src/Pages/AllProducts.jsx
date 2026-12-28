import Hoc from "@/Hoc/Hoc";
import React, { useState, useEffect } from "react";

function AllProducts() {
  // Generate Unique ID
  const generateId = () => crypto.randomUUID();

  // Initial Products
  const initialProducts = [
    {
      id: generateId(),
      name: "Men T-Shirt",
      price: 500,
      category: "Men Fashion",
      stock: 25,
      image: "",
    },
    {
      id: generateId(),
      name: "Women Dress",
      price: 1200,
      category: "Women Fashion",
      stock: 15,
      image: "",
    },
    {
      id: generateId(),
      name: "Shoes",
      price: 2000,
      category: "Footwear",
      stock: 8,
      image: "",
    },
  ];

  // Products from LocalStorage
  const [products, setProducts] = useState(() => {
    try {
      if (typeof window !== "undefined") {
        const savedProducts = localStorage.getItem("products");

        if (savedProducts) {
          const parsedProducts = JSON.parse(savedProducts);

          if (Array.isArray(parsedProducts)) {
            return parsedProducts;
          }
        }
      }
    } catch (error) {
      console.log("LocalStorage Error:", error);
    }

    return initialProducts;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  // Form Object
  const [obj, setObj] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  });

  // Save Products in LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem("products", JSON.stringify(products));
    } catch (error) {
      console.log("LocalStorage Error:", error);
    }
  }, [products]);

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
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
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
      price: "",
      category: "",
      stock: "",
      image: "",
    });

    setEditId(null);
  };

  // Add Product
  const addProduct = (e) => {
    e.preventDefault();

    const newProduct = {
      id: generateId(),
      name: obj.name.trim(),
      price: Number(obj.price),
      category: obj.category,
      stock: Number(obj.stock),
      image: obj.image,
    };

    setProducts((prev) => [...prev, newProduct]);

    setSearch("");
    resetForm();
    setShowForm(false);
  };

  // Edit Product
  const editProduct = (id) => {
    const selectedProduct = products.find((item) => item.id === id);

    if (!selectedProduct) return;

    setObj({
      name: selectedProduct.name,
      price: selectedProduct.price,
      category: selectedProduct.category,
      stock: selectedProduct.stock,
      image: selectedProduct.image || "",
    });

    setEditId(id);
    setShowForm(true);
  };

  // Update Product
  const updateProduct = (e) => {
    e.preventDefault();

    const updatedProduct = {
      id: editId,
      name: obj.name.trim(),
      price: Number(obj.price),
      category: obj.category,
      stock: Number(obj.stock),
      image: obj.image,
    };

    setProducts((prev) =>
      prev.map((item) => (item.id === editId ? updatedProduct : item)),
    );

    resetForm();
    setShowForm(false);
    setSearch("");
  };

  // Form Submit
  const handleSubmit = (e) => {
    if (editId !== null) {
      updateProduct(e);
    } else {
      addProduct(e);
    }
  };

  // Search Product
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  // Delete Product
  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    setProducts((prev) => prev.filter((item) => item.id !== id));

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

  // Dashboard Stats
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, item) => total + Number(item.stock),
    0,
  );

  const lowStock = products.filter((item) => Number(item.stock) <= 10).length;

  const totalValue = products.reduce(
    (total, item) => total + Number(item.price) * Number(item.stock),
    0,
  );

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-7 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-blue-300 mb-2">
              STORE MANAGEMENT / PRODUCTS
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Products Management
            </h1>

            <p className="text-sm text-slate-300 mt-2">
              Manage, track and organize your store products.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>

              <span className="text-xs font-medium text-white">
                {products.length} Total Products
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
            className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-5 py-3 rounded-xl shadow-md transition duration-200 w-full sm:w-auto"
          >
            {showForm ? "Close Form" : "+ Add New Product"}
          </button>
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Total Products */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 font-medium">
                Total Products
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-3">
                {totalProducts}
              </h2>
            </div>

            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl">
              📦
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4">Products in your store</p>
        </div>

        {/* Total Stock */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Stock</p>

              <h2 className="text-3xl font-bold text-slate-800 mt-3">
                {totalStock}
              </h2>
            </div>

            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl">
              🏬
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            Available inventory units
          </p>
        </div>

        {/* Low Stock */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 font-medium">
                Low Stock Products
              </p>

              <h2 className="text-3xl font-bold text-red-600 mt-3">
                {lowStock}
              </h2>
            </div>

            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center text-2xl">
              ⚠️
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            Products with 10 or fewer units
          </p>
        </div>

        {/* Total Value */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 font-medium">Stock Value</p>

              <h2 className="text-2xl font-bold text-green-600 mt-3">
                ₹{totalValue.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-2xl">
              ₹
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            Total price × available stock
          </p>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-800">
              {editId !== null ? "Edit Product" : "Add New Product"}
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Enter product details below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Product Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Product Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter product name"
                value={obj.name}
                onChange={inputChange}
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Product Price */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Product Price (₹)
              </label>

              <input
                type="number"
                name="price"
                placeholder="Enter product price"
                value={obj.price}
                onChange={inputChange}
                min="1"
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Product Category */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Product Category
              </label>

              <select
                name="category"
                value={obj.category}
                onChange={inputChange}
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              >
                <option value="">Select Category</option>
                <option value="Men Fashion">Men Fashion</option>
                <option value="Women Fashion">Women Fashion</option>
                <option value="Footwear">Footwear</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            {/* Product Stock */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Available Stock
              </label>

              <input
                type="number"
                name="stock"
                placeholder="Enter stock quantity"
                value={obj.stock}
                onChange={inputChange}
                min="0"
                required
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Product Image */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Product Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={imageChange}
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl text-sm"
              />

              {obj.image && (
                <div className="mt-4 flex items-center gap-4">
                  <img
                    src={obj.image}
                    alt="Product Preview"
                    className="w-24 h-24 object-cover rounded-xl border border-slate-200"
                  />

                  <div>
                    <p className="font-semibold text-slate-700">
                      Image Preview
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Selected product image
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              {editId !== null ? "Update Product" : "Save Product"}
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

      {/* Product List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-w-0">
        {/* Table Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">All Products</h2>

            <p className="text-sm text-slate-500 mt-1">
              View and manage your products.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-80">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="px-5 py-4 font-semibold">Product ID</th>
                <th className="px-5 py-4 font-semibold">Image</th>
                <th className="px-5 py-4 font-semibold">Product Name</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 hover:bg-blue-50/50 transition"
                  >
                    <td className="px-5 py-4">
                      <span className="text-xs font-medium text-slate-500">
                        {item.id.slice(0, 8)}...
                      </span>
                    </td>

                    {/* Product Image */}
                    <td className="px-5 py-4">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 object-cover rounded-xl border border-slate-200"
                        />
                      ) : (
                        <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center text-xs text-slate-400">
                          No Image
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {item.name}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">Product</p>
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-700">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-semibold">
                        {item.category}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                          Number(item.stock) <= 10
                            ? "bg-red-50 text-red-600"
                            : "bg-green-50 text-green-600"
                        }`}
                      >
                        {Number(item.stock) <= 10 ? "Low Stock" : "In Stock"}:{" "}
                        {item.stock}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => editProduct(item.id)}
                          className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-2 rounded-lg text-sm font-semibold transition"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteProduct(item.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm font-semibold transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-12">
                    <div className="text-4xl mb-3">📦</div>

                    <p className="font-semibold text-slate-700">
                      No Products Found
                    </p>

                    <p className="text-sm text-slate-400 mt-1">
                      Try searching with another product name.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-5 py-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {totalProducts}
            </span>{" "}
            products
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hoc(AllProducts);
