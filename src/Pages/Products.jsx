
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import { addToCart } from '../Redux/Action/CartAction';

 function Products() {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems);

    const handleAddToCart = (item) => {
        dispatch(addToCart({ ...item, category: "Fashion" }));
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
        cartItems.find((cartItem) => cartItem.id === id)?.quantity || 0;

    let products = [
        { id: 1, name: "Men Casual T-Shirt", price: 499, oldPrice: 799, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
        { id: 2, name: "Women Floral Dress", price: 999, oldPrice: 1499, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500" },
        { id: 3, name: "Men Denim Jeans", price: 1199, oldPrice: 1599, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500" },
        { id: 4, name: "Women Handbag", price: 899, oldPrice: 1299, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
        { id: 5, name: "Men Formal Shirt", price: 899, oldPrice: 1299, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500" },
        { id: 6, name: "Women High Heels", price: 1299, oldPrice: 1799, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" },
        { id: 7, name: "Men Casual Jacket", price: 1499, oldPrice: 1999, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500" },
        { id: 8, name: "Women Kurti", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500" },
        { id: 9, name: "Men Sports Shoes", price: 1799, oldPrice: 2299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
        { id: 10, name: "Women Denim Jeans", price: 1099, oldPrice: 1499, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500" },
        { id: 11, name: "Men Hoodie", price: 999, oldPrice: 1399, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
        { id: 12, name: "Women Sunglasses", price: 599, oldPrice: 899, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
        { id: 13, name: "Men Polo T-Shirt", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500" },
        { id: 14, name: "Women Party Dress", price: 1599, oldPrice: 2199, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500" },
        { id: 15, name: "Men Leather Jacket", price: 2499, oldPrice: 3299, image: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=500" },
        { id: 16, name: "Women Sneakers", price: 1199, oldPrice: 1699, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
        { id: 17, name: "Men Formal Shoes", price: 1999, oldPrice: 2599, image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500" },
        { id: 18, name: "Women Saree", price: 1499, oldPrice: 1999, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
        { id: 19, name: "Men Cotton Pants", price: 899, oldPrice: 1199, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500" },
        { id: 20, name: "Women Crop Top", price: 499, oldPrice: 799, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500" },
        { id: 21, name: "Men Winter Sweater", price: 1199, oldPrice: 1599, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500" },
        { id: 22, name: "Women Shoulder Bag", price: 999, oldPrice: 1399, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500" },
        { id: 23, name: "Men Blazer", price: 2199, oldPrice: 2999, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" },
        { id: 24, name: "Women Summer Dress", price: 899, oldPrice: 1299, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500" },
        { id: 25, name: "Men Casual Sneakers", price: 1899, oldPrice: 2499, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
        { id: 26, name: "Women Suit", price: 399, oldPrice: 599, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500" },
        { id: 27, name: "Men Printed Shirt", price: 799, oldPrice: 1199, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500" },
        { id: 28, name: "Women Flats", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=500" },
        { id: 29, name: "Men Cargo Pants", price: 1099, oldPrice: 1499, image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500" },
        { id: 30, name: "Women Traditional Suit", price: 1299, oldPrice: 1799, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500" },
        { id: 31, name: "Men Track Pants", price: 899, oldPrice: 1299, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500" },
        { id: 32, name: "Women Black Top", price: 599, oldPrice: 899, image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500" },
        { id: 33, name: "Men Round Neck T-Shirt", price: 449, oldPrice: 699, image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=500" },
        { id: 34, name: "Women Maxi Dress", price: 1199, oldPrice: 1599, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500" },
        { id: 35, name: "Men Checked Shirt", price: 899, oldPrice: 1299, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500" },
        { id: 36, name: "Women Denim Jacket", price: 1399, oldPrice: 1899, image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500" },
        { id: 37, name: "Men Loafers", price: 1399, oldPrice: 1899, image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=500" },
        { id: 38, name: "Women Mini Skirt", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500" },
        { id: 39, name: "Men Traditional Kurta", price: 999, oldPrice: 1399, image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500" },
        { id: 40, name: "Women Ethnic Wear", price: 1599, oldPrice: 2199, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
        { id: 41, name: "Men Business Suit", price: 3499, oldPrice: 4499, image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=500" },
        { id: 42, name: "Women Sports Shoes", price: 1499, oldPrice: 1999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
        { id: 43, name: "Women Leather Suit", price: 499, oldPrice: 799, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500" },
        { id: 44, name: "Women Handbag Black", price: 1199, oldPrice: 1699, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
        { id: 45, name: "Men Denim Jacket", price: 1699, oldPrice: 2299, image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500" },
        { id: 46, name: "Women White Shirt", price: 799, oldPrice: 1099, image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500" },
        { id: 47, name: "Men Sports Shorts", price: 599, oldPrice: 899, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500" },
        { id: 48, name: "Women High Waist Jeans", price: 1299, oldPrice: 1799, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500" },
        { id: 49, name: "Men Oxford Shoes", price: 2299, oldPrice: 2999, image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500" },
        { id: 50, name: "Women Cardigan", price: 1099, oldPrice: 1499, image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500" },
        { id: 51, name: "Men Zip Hoodie", price: 1099, oldPrice: 1499, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
        { id: 52, name: "Women Party Heels", price: 1499, oldPrice: 1999, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" },
        { id: 53, name: "Men Cotton Shirt", price: 749, oldPrice: 1099, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500" },
        { id: 54, name: "Women Floral Top", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500" },
        { id: 55, name: "Men Running Shoes", price: 1599, oldPrice: 2199, image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500" },
        { id: 56, name: "Women Palazzo Pants", price: 799, oldPrice: 1199, image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500" },
        { id: 57, name: "Men Black T-Shirt", price: 399, oldPrice: 699, image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=500" },
        { id: 58, name: "Women Wedding Dress", price: 2999, oldPrice: 3999, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500" },
        { id: 59, name: "Men Slim Fit Jeans", price: 1299, oldPrice: 1799, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500" },
        { id: 60, name: "Women Pink Dress", price: 1399, oldPrice: 1899, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500" },
        { id: 61, name: "Men Winter Jacket", price: 1899, oldPrice: 2499, image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500" },
        { id: 62, name: "Women Casual Sneakers", price: 1199, oldPrice: 1599, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
        { id: 63, name: "Men Casual Sandals", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500" },
        { id: 64, name: "Women Traditional Saree", price: 1999, oldPrice: 2699, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" }
    ];

    return (
       <>

<div className="min-h-screen bg-[#FBF4FD] pt-32 px-5 sm:px-8 pb-20">

    {/* Heading Section */}
    <div className="max-w-7xl mx-auto text-center mb-16">

        <span className="inline-block bg-pink-100 text-pink-600 border border-pink-200 px-6 py-2 rounded-full text-sm font-bold mb-5">
            ✨ EXPLORE OUR COLLECTION
        </span>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5">
            Fashion <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Collection</span>
        </h1>

        <p className="text-gray-500 max-w-2xl mx-auto leading-7 text-sm sm:text-base">
            Discover the latest men's and women's fashion products.
            Find your perfect style with our exclusive premium collection.
        </p>

        <div className="flex justify-center gap-3 mt-7">
            <span className="w-12 h-1.5 rounded-full bg-pink-600"></span>
            <span className="w-4 h-1.5 rounded-full bg-purple-500"></span>
            <span className="w-4 h-1.5 rounded-full bg-blue-500"></span>
        </div>

    </div>


    {/* Collection Top Bar */}
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">

        <div>
            <h2 className="text-2xl font-bold text-gray-900">
                Our Products
            </h2>
            <p className="text-gray-500 text-sm mt-1">
                Find something special for your wardrobe.
            </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-white border border-purple-100 px-5 py-3 rounded-xl shadow-sm text-sm font-semibold text-purple-700">
            ✦ Premium Fashion Store
        </div>

    </div>


    {/* Products Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 max-w-7xl mx-auto">

        {products.map((item) => (

            <div
                key={item.id}
                className="group bg-white border border-purple-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-purple-200/60 hover:-translate-y-2 transition-all duration-500"
            >

                {/* Product Image */}
                <div className="relative overflow-hidden bg-purple-50">

                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <span className="absolute top-4 left-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                        Premium
                    </span>

                    <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-pink-600 text-xs font-bold px-3 py-2 rounded-full shadow">
                        New
                    </span>

                </div>


                {/* Product Details */}
                <div className="p-5">

                    <div className="flex items-center justify-between mb-3">

                        <span className="text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full">
                            Fashion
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

                        <span className="text-2xl font-extrabold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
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
                        className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 hover:from-pink-700 hover:via-purple-700 hover:to-blue-700 text-white py-3 rounded-xl font-bold shadow-md hover:shadow-lg hover:shadow-purple-200 transition-all duration-300"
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

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white text-center px-6 py-14 shadow-xl shadow-purple-200">

            <div className="absolute w-40 h-40 rounded-full bg-white/10 -top-20 -left-10"></div>
            <div className="absolute w-48 h-48 rounded-full bg-white/10 -bottom-24 -right-10"></div>

            <div className="relative z-10">

                <span className="text-pink-100 text-sm font-bold">
                    ✨ FIND YOUR PERFECT LOOK
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-4">
                    Style That Speaks For You
                </h2>

                <p className="text-purple-100 max-w-xl mx-auto leading-7 mb-7">
                    Upgrade your wardrobe with our latest fashion trends
                    and make every moment stylish.
                </p>

                <button className="bg-white text-purple-700 px-8 py-3 rounded-full font-bold hover:bg-pink-100 hover:scale-105 transition-all duration-300 shadow-lg">
                    Explore More →
                </button>

            </div>

        </div>

    </div>

</div>

       </>
    );
}
export default Products;
