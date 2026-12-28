
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import { addToCart } from '../Redux/Action/CartAction';

export default function WomenFashion() {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems);

    const handleAddToCart = (item) => {
        dispatch(
            addToCart({
                ...item,
                id: `women-${item.id}`,
                category: "Women's Fashion",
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
        cartItems.find((cartItem) => cartItem.id === `women-${id}`)?.quantity || 0;

    let products = [
        { id: 1, name: "Women's Party Dress", price: 999, oldPrice: 1499, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500" },
        { id: 2, name: "Designer Saree", price: 1599, oldPrice: 2199, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
        { id: 3, name: "Casual Top", price: 599, oldPrice: 899, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500" },
        { id: 4, name: "Denim Jeans", price: 1199, oldPrice: 1599, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500" },
        { id: 5, name: "Anarkali Suit", price: 1899, oldPrice: 2499, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
        { id: 6, name: "Women's Jacket", price: 1599, oldPrice: 2199, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500" },
        { id: 7, name: "Designer Lehenga", price: 2999, oldPrice: 3999, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500" },
        { id: 8, name: "Handbag", price: 1299, oldPrice: 1799, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
        { id: 9, name: "High Heels", price: 1499, oldPrice: 1999, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" },
        { id: 10, name: "Women's Sneakers", price: 1799, oldPrice: 2299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
        { id: 11, name: "Traditional Kurti", price: 799, oldPrice: 1199, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500" },
        { id: 12, name: "Crop Top", price: 499, oldPrice: 799, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500" },
        { id: 13, name: "Long Skirt", price: 899, oldPrice: 1299, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500" },
        { id: 14, name: "Women's Sweater", price: 1099, oldPrice: 1499, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500" },
        { id: 15, name: "Party Wear Gown", price: 1999, oldPrice: 2799, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500" },
        { id: 16, name: "Shoulder Bag", price: 999, oldPrice: 1399, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500" },
        { id: 17, name: "Women's Sandals", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=500" },
        { id: 18, name: "Fashion Scarf", price: 399, oldPrice: 599, image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500" },
        { id: 19, name: "Women's Blazer", price: 1799, oldPrice: 2399, image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500" },
        { id: 20, name: "Fashion Jewellery", price: 499, oldPrice: 799, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500" },
        { id: 21, name: "Cotton Salwar Suit", price: 1199, oldPrice: 1599, image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500" },
        { id: 22, name: "Floral Summer Dress", price: 899, oldPrice: 1299, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500" },
        { id: 23, name: "Printed Saree", price: 1399, oldPrice: 1899, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
        { id: 24, name: "Women's Palazzo", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500" },
        { id: 25, name: "Designer Earrings", price: 399, oldPrice: 699, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500" },
        { id: 26, name: "Women's Wrist Watch", price: 1199, oldPrice: 1599, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
        { id: 27, name: "Traditional Dupatta", price: 499, oldPrice: 799, image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500" },
        { id: 28, name: "Women's Sunglasses", price: 599, oldPrice: 899, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
        { id: 29, name: "Embroidered Kurta", price: 999, oldPrice: 1399, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
        { id: 30, name: "Casual Denim Jacket", price: 1499, oldPrice: 1999, image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500" },
        { id: 31, name: "Women's Clutch Bag", price: 799, oldPrice: 1199, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
        { id: 32, name: "Traditional Wedding Wear", price: 2499, oldPrice: 3299, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500" }
    ];
    return (
       <>
       
<div className="min-h-screen bg-[#FBF4FD] pt-32 px-5 sm:px-8 pb-20">

    {/* Heading Section */}
    <div className="max-w-7xl mx-auto text-center mb-16">

        <span className="inline-block bg-pink-100 text-pink-700 border border-pink-200 px-6 py-2 rounded-full text-sm font-bold mb-5">
            ✨ WOMEN'S EXCLUSIVE COLLECTION
        </span>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5">
            Women's <span className="bg-gradient-to-r from-pink-500 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">Collection</span>
        </h1>

        <p className="text-gray-500 max-w-2xl mx-auto leading-7 text-sm sm:text-base">
            Discover the latest women's fashion trends. Explore elegant outfits,
            premium clothing and beautiful designs made for every occasion.
        </p>

        <div className="flex justify-center gap-3 mt-7">
            <span className="w-12 h-1.5 rounded-full bg-pink-500"></span>
            <span className="w-4 h-1.5 rounded-full bg-purple-500"></span>
            <span className="w-4 h-1.5 rounded-full bg-fuchsia-500"></span>
        </div>

    </div>


    {/* Collection Top Bar */}
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">

        <div>
            <h2 className="text-2xl font-bold text-gray-900">
                Women's Fashion Products
            </h2>

            <p className="text-gray-500 text-sm mt-1">
                Discover elegance, beauty and your perfect style.
            </p>
        </div>

        <span className="inline-flex items-center gap-2 bg-white border border-pink-100 px-5 py-3 rounded-xl shadow-sm text-sm font-semibold text-pink-700">
            ✦ Elegant Women's Style
        </span>

    </div>


    {/* Products Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 max-w-7xl mx-auto">

        {products.map((item) => (

            <div
                key={item.id}
                className="group bg-white border border-pink-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-pink-200/60 hover:-translate-y-2 transition-all duration-500"
            >

                {/* Product Image */}
                <div className="relative overflow-hidden bg-pink-50">

                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <span className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                        Women's Wear
                    </span>

                    <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-pink-600 text-xs font-bold px-3 py-2 rounded-full shadow">
                        New
                    </span>

                </div>


                {/* Product Details */}
                <div className="p-5">

                    <div className="flex items-center justify-between mb-3">

                        <span className="text-xs font-bold text-pink-700 bg-pink-50 px-3 py-1.5 rounded-full">
                            Women's Fashion
                        </span>

                        <span className="text-yellow-500 text-sm">
                            ★★★★★
                        </span>

                    </div>


                    <h2 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-pink-600 transition-colors duration-300">
                        {item.name}
                    </h2>


                    {/* Price */}
                    <div className="flex items-center gap-3 mb-5">

                        <span className="text-2xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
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
                        className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-pink-500 via-purple-600 to-fuchsia-500 hover:from-pink-600 hover:via-purple-700 hover:to-fuchsia-600 text-white py-3 rounded-xl font-bold shadow-md hover:shadow-lg hover:shadow-pink-200 transition-all duration-300"
                    >
                        <span>🛍️</span>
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

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-500 via-purple-600 to-fuchsia-500 text-white text-center px-6 py-14 shadow-xl shadow-pink-200">

            <div className="absolute w-40 h-40 rounded-full bg-white/10 -top-20 -left-10"></div>

            <div className="absolute w-48 h-48 rounded-full bg-white/10 -bottom-24 -right-10"></div>

            <div className="relative z-10">

                <span className="text-pink-100 text-sm font-bold">
                    ✨ ELEVATE YOUR STYLE
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-4">
                    Be Elegant. Be Beautiful.
                </h2>

                <p className="text-purple-100 max-w-xl mx-auto leading-7 mb-7">
                    Explore our exclusive women's fashion collection.
                    Discover beautiful styles and make every moment special.
                </p>

                <button className="bg-white text-pink-700 px-8 py-3 rounded-full font-bold hover:bg-pink-50 hover:scale-105 transition-all duration-300 shadow-lg">
                    Explore Collection →
                </button>

            </div>

        </div>

    </div>

</div>
        </>
    )
}
