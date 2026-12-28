import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { addToCart } from "../Redux/Action/CartAction";

export default function MensFashion() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const handleAddToCart = (item) => {
    dispatch(
      addToCart({
        ...item,
        id: `men-${item.id}`,
        category: "Men's Fashion",
      }),
    );
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `${item.name} added to cart`,
      showConfirmButton: false,
      timer: 1400,
    });
  };

  const getItemQty = (id) =>
    cartItems.find((cartItem) => cartItem.id === `men-${id}`)?.quantity || 0;

  let products = [
    {
      id: 1,
      name: "Men Casual T-Shirt",
      price: 499,
      oldPrice: 799,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    },
    {
      id: 2,
      name: "Men Formal Shirt",
      price: 899,
      oldPrice: 1299,
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
    },
    {
      id: 3,
      name: "Men Denim Jeans",
      price: 1199,
      oldPrice: 1599,
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    },
    {
      id: 4,
      name: "Men Casual Jacket",
      price: 1499,
      oldPrice: 1999,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    },
    {
      id: 5,
      name: "Men Hoodie",
      price: 999,
      oldPrice: 1399,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    },
    {
      id: 6,
      name: "Men Sports Shoes",
      price: 1799,
      oldPrice: 2299,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      id: 7,
      name: "Men Formal Shoes",
      price: 1999,
      oldPrice: 2599,
      image:
        "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500",
    },
    {
      id: 8,
      name: "Men Polo T-Shirt",
      price: 699,
      oldPrice: 999,
      image:
        "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500",
    },
    {
      id: 9,
      name: "Men Black T-Shirt",
      price: 399,
      oldPrice: 699,
      image:
        "https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=500",
    },
    {
      id: 10,
      name: "Men Leather Jacket",
      price: 2499,
      oldPrice: 3299,
      image:
        "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=500",
    },
    {
      id: 11,
      name: "Men Cotton Pants",
      price: 899,
      oldPrice: 1199,
      image:
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500",
    },
    {
      id: 12,
      name: "Men Running Shoes",
      price: 1599,
      oldPrice: 2199,
      image:
        "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500",
    },
    {
      id: 13,
      name: "Men Winter Sweater",
      price: 1199,
      oldPrice: 1599,
      image:
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500",
    },
    {
      id: 14,
      name: "Men Sports Shorts",
      price: 599,
      oldPrice: 899,
      image:
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500",
    },
    {
      id: 15,
      name: "Men Casual Sneakers",
      price: 1899,
      oldPrice: 2499,
      image:
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
    },
    {
      id: 16,
      name: "Men Blazer",
      price: 2199,
      oldPrice: 2999,
      image:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500",
    },
    {
      id: 17,
      name: "Men Printed Shirt",
      price: 799,
      oldPrice: 1199,
      image:
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500",
    },
    {
      id: 18,
      name: "Men Cargo Pants",
      price: 1099,
      oldPrice: 1499,
      image:
        "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500",
    },
    {
      id: 19,
      name: "Men Denim Jacket",
      price: 1699,
      oldPrice: 2299,
      image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500",
    },
    {
      id: 20,
      name: "Men Track Pants",
      price: 899,
      oldPrice: 1299,
      image:
        "https://cdn07.nnnow.com/web-images/medium/styles/WYDK3JAQ34G/1755780344511/1.jpg",
    },
    {
      id: 21,
      name: "Men Leather Belt",
      price: 499,
      oldPrice: 799,
      image:
        "https://static.ticimax.cloud/10864/uploads/blog/takim-elbise-secerken-dikkate-alinmasi-g-1dc9.jpg",
    },
    {
      id: 22,
      name: "Men Loafers",
      price: 1399,
      oldPrice: 1899,
      image:
        "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=500",
    },
    {
      id: 23,
      name: "Men Traditional Kurta",
      price: 999,
      oldPrice: 1399,
      image:
        "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500",
    },
    {
      id: 24,
      name: "Men Business Suit",
      price: 3499,
      oldPrice: 4499,
      image:
        "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=500",
    },
    {
      id: 25,
      name: "Men Round Neck T-Shirt",
      price: 449,
      oldPrice: 699,
      image:
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=500",
    },
    {
      id: 26,
      name: "Men Casual Sandals",
      price: 699,
      oldPrice: 999,
      image:
        "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500",
    },
    {
      id: 27,
      name: "Men Checked Shirt",
      price: 899,
      oldPrice: 1299,
      image:
        "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500",
    },
    {
      id: 28,
      name: "Men Slim Fit Jeans",
      price: 1299,
      oldPrice: 1799,
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    },
    {
      id: 29,
      name: "Men Wedding Sherwani",
      price: 2999,
      oldPrice: 3999,
      image:
        "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500",
    },
    {
      id: 30,
      name: "Men Oxford Shoes",
      price: 2299,
      oldPrice: 2999,
      image:
        "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500",
    },
    {
      id: 31,
      name: "Men Zip Hoodie",
      price: 1099,
      oldPrice: 1499,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    },
    {
      id: 32,
      name: "Men Cotton Shirt",
      price: 749,
      oldPrice: 1099,
      image: "https://www.oswalsuitings.com/assets/img/home/men-formal5.jpg",
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-[#FBF4FD] pt-32 px-5 sm:px-8 pb-20">
        {/* Heading Section */}
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-700 border border-blue-200 px-6 py-2 rounded-full text-sm font-bold mb-5">
            ✨ MEN'S EXCLUSIVE COLLECTION
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5">
            Men's{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Collection
            </span>
          </h1>

          <p className="text-gray-500 max-w-2xl mx-auto leading-7 text-sm sm:text-base">
            Discover the latest men's fashion trends. Explore stylish outfits,
            premium clothing and modern designs made for every occasion.
          </p>

          <div className="flex justify-center gap-3 mt-7">
            <span className="w-12 h-1.5 rounded-full bg-blue-600"></span>
            <span className="w-4 h-1.5 rounded-full bg-purple-500"></span>
            <span className="w-4 h-1.5 rounded-full bg-pink-500"></span>
          </div>
        </div>

        {/* Collection Top Bar */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Men's Fashion Products
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Upgrade your wardrobe with premium styles.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 bg-white border border-blue-100 px-5 py-3 rounded-xl shadow-sm text-sm font-semibold text-blue-700">
            ✦ Modern Men's Style
          </span>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 max-w-7xl mx-auto">
          {products.map((item) => (
            <div
              key={item.id}
              className="group bg-white border border-purple-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-blue-200/60 hover:-translate-y-2 transition-all duration-500"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-blue-50">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                  Men's Wear
                </span>
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-pink-600 text-xs font-bold px-3 py-2 rounded-full shadow">
                  New
                </span>
              </div>
              {/* Product Details */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full">
                    Men's Fashion
                  </span>
                  <span className="text-yellow-500 text-sm">★★★★★</span>
                </div>
                <h2 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {item.name}
                </h2>
                {/* Price */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    ₹{item.price}
                  </span>
                  <span className="text-gray-400 line-through text-sm">
                    ₹{item.oldPrice}
                  </span>
                </div>
                {/* Add To Cart */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white py-3 rounded-xl font-bold shadow-md hover:shadow-lg hover:shadow-blue-200 transition-all duration-300"
                >
                  <span>🛒</span>
                  {getItemQty(item.id) > 0
                    ? `Add To Cart (${getItemQty(item.id)})`
                    : "Add To Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="max-w-7xl mx-auto mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-center px-6 py-14 shadow-xl shadow-purple-200">
            <div className="absolute w-40 h-40 rounded-full bg-white/10 -top-20 -left-10"></div>
            <div className="absolute w-48 h-48 rounded-full bg-white/10 -bottom-24 -right-10"></div>
            <div className="relative z-10">
              <span className="text-blue-100 text-sm font-bold">
                ✨ UPGRADE YOUR STYLE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-4">
                Dress Smart. Look Confident.
              </h2>
              <p className="text-purple-100 max-w-xl mx-auto leading-7 mb-7">
                Find your perfect look with our latest men's fashion collection.
                Make every outfit a statement.
              </p>
              <button className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-blue-50 hover:scale-105 transition-all duration-300 shadow-lg">
                Explore Collection →
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
