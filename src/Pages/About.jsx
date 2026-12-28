
import React from 'react';
import { Link } from "react-router-dom";

export default function About() {
    return (
        <>

<div className="w-full bg-[#F9FAFB]">

<section className="relative overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white text-center py-24 px-5">

    {/* Background Design */}
    <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-24 -left-20"></div>
    <div className="absolute w-72 h-72 bg-white/10 rounded-full -bottom-40 -right-10"></div>
    <div className="absolute w-40 h-40 bg-pink-300/20 rounded-full top-10 right-20"></div>

    <div className="relative z-10 max-w-4xl mx-auto">

        {/* Gradient Badge */}
        <span className="inline-block bg-gradient-to-r from-pink-400/40 via-purple-400/40 to-blue-400/40 border border-white/30 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
            ✨ Welcome To Our Fashion Store
        </span>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-5 mt-6">
            About Us
        </h1>

        {/* Description */}
        <p className="text-pink-100 text-lg max-w-2xl mx-auto leading-8">
            Discover the latest trends in Men's and Women's Fashion.
            Style, comfort and quality all in one place.
            Express your personality with our exclusive fashion collection.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">

            <a href="#about"
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 border border-white/40 text-white px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300">
                Discover More →
            </a>

            <a href="#products"
                className="border border-white/70 bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full font-bold hover:bg-white hover:text-purple-700 transition duration-300">
                Explore Products
            </a>

        </div>

        {/* Features */}
        <div className="flex justify-center gap-8 mt-12 flex-wrap text-sm text-purple-100">
            <span>✦ Premium Quality</span>
            <span>✦ Latest Fashion Trends</span>
            <span>✦ Stylish Collection</span>
        </div>

    </div>

</section>

    {/* Who We Are */}
    <section className="max-w-7xl mx-auto px-5 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        <div>
            <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
                alt="Fashion Store"
                className="w-full h-[350px] object-cover rounded-2xl shadow-lg hover:scale-105 transition duration-500"
            />
        </div>

        <div>
            <span className="text-pink-600 font-bold uppercase tracking-wider">
                Welcome To Our Store
            </span>

            <h2 className="text-3xl font-bold text-gray-800 mb-5 mt-3">
                Who We Are
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
                Welcome to our Fashion Store! We offer a stylish
                collection of Men's and Women's clothing,
                footwear and accessories.
                Our goal is to make fashion simple, affordable
                and accessible for everyone.
            </p>

            <p className="text-gray-600 leading-8">
                From casual outfits to traditional wear and
                party collections, we bring you the latest
                fashion trends with quality and comfort.
            </p>

            <button className="bg-pink-600 text-white px-7 py-3 rounded-lg mt-6 hover:bg-purple-700 transition">
                Shop Now
            </button>
        </div>

    </section>

    {/* Mission & Vision */}
    <section className="bg-pink-50 py-16 px-5">

        <div className="max-w-7xl mx-auto text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800">
                Our Mission & Vision
            </h2>
            <p className="text-gray-500 mt-3">
                What inspires us and where we want to go.
            </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition border-t-4 border-pink-500">
                <div className="text-4xl mb-4">🎯</div>
                <h2 className="text-2xl font-bold text-pink-600 mb-4">
                    Our Mission
                </h2>

                <p className="text-gray-600 leading-7">
                    Our mission is to provide fashionable,
                    high-quality and affordable clothing
                    for men and women. We want every customer
                    to feel confident and stylish.
                </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition border-t-4 border-purple-600">
                <div className="text-4xl mb-4">👁️</div>
                <h2 className="text-2xl font-bold text-purple-700 mb-4">
                    Our Vision
                </h2>

                <p className="text-gray-600 leading-7">
                    Our vision is to become a trusted fashion
                    destination by offering the latest trends,
                    excellent quality and a wonderful
                    shopping experience.
                </p>
            </div>

        </div>
    </section>

    {/* What We Offer */}
    <section className="max-w-7xl mx-auto px-5 py-16">

        <div className="text-center mb-10">
            <span className="text-pink-600 font-bold">
                OUR COLLECTION
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-3">
                What We Offer
            </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">

            <div className="p-8 bg-white border border-pink-100 rounded-xl text-center shadow hover:shadow-xl hover:-translate-y-2 transition duration-300">
                <div className="text-4xl mb-4">👔</div>
                <h3 className="text-xl font-bold mb-3 text-pink-600">
                    Men's Fashion
                </h3>

                <p className="text-gray-600 leading-7">
                    Explore stylish shirts, jeans, t-shirts,
                    jackets, shoes and accessories for men.
                </p>
            </div>

            <div className="p-8 bg-white border border-purple-100 rounded-xl text-center shadow hover:shadow-xl hover:-translate-y-2 transition duration-300">
                <div className="text-4xl mb-4">👗</div>
                <h3 className="text-xl font-bold mb-3 text-purple-700">
                    Women's Fashion
                </h3>

                <p className="text-gray-600 leading-7">
                    Discover beautiful dresses, sarees,
                    kurtis, handbags, footwear and more.
                </p>
            </div>

            <div className="p-8 bg-white border border-pink-100 rounded-xl text-center shadow hover:shadow-xl hover:-translate-y-2 transition duration-300">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="text-xl font-bold mb-3 text-pink-600">
                    Quality Products
                </h3>

                <p className="text-gray-600 leading-7">
                    We focus on quality, comfort and
                    affordable prices for every customer.
                </p>
            </div>

        </div>
    </section>

    {/* Why Choose Us */}
    <section className="bg-purple-50 py-16 px-5">

        <div className="max-w-7xl mx-auto text-center mb-12">
            <span className="text-pink-600 font-bold">
                WHY CHOOSE US
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-3">
                Why Shop With Us?
            </h2>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
                {
                    icon: "✨",
                    title: "Latest Trends",
                    desc: "Explore the latest fashion collections."
                },
                {
                    icon: "💰",
                    title: "Affordable Price",
                    desc: "Fashion that fits your budget."
                },
                {
                    icon: "🚚",
                    title: "Easy Shopping",
                    desc: "Simple and convenient shopping experience."
                },
                {
                    icon: "❤️",
                    title: "Customer Support",
                    desc: "We care about your shopping experience."
                }
            ].map((item, index) => (
                <div key={index}
                    className="bg-white p-7 rounded-xl text-center shadow hover:shadow-xl transition">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="font-bold text-lg text-purple-700 mb-3">
                        {item.title}
                    </h3>
                    <p className="text-gray-600">
                        {item.desc}
                    </p>
                </div>
            ))}

        </div>
    </section>

    {/* Shopping Process */}
    <section className="max-w-7xl mx-auto px-5 py-16">

        <div className="text-center mb-12">
            <span className="text-pink-600 font-bold">
                SIMPLE & EASY
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-3">
                How Shopping Works
            </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

            {[
                ["01", "Explore Products", "Browse our latest fashion collection."],
                ["02", "Choose Your Style", "Select your favourite products."],
                ["03", "Place Your Order", "Add products to cart and checkout."],
                ["04", "Enjoy Shopping", "Receive your order and enjoy your style."]
            ].map((item, index) => (
                <div key={index}
                    className="relative bg-white p-7 rounded-xl shadow-md hover:shadow-xl transition border border-pink-100">
                    <span className="text-4xl font-bold text-pink-200">
                        {item[0]}
                    </span>
                    <h3 className="text-lg font-bold text-purple-700 mt-4 mb-3">
                        {item[1]}
                    </h3>
                    <p className="text-gray-600">
                        {item[2]}
                    </p>
                </div>
            ))}

        </div>
    </section>

    {/* Statistics */}
    <section className="bg-gradient-to-r from-pink-600 to-purple-700 py-14 px-5 text-white">

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            {[
                ["500+", "Products"],
                ["1000+", "Happy Customers"],
                ["50+", "Fashion Styles"],
                ["24/7", "Customer Support"]
            ].map((item, index) => (
                <div key={index}>
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">
                        {item[0]}
                    </h2>
                    <p className="text-pink-100 font-medium">
                        {item[1]}
                    </p>
                </div>
            ))}

        </div>
    </section>

    {/* Final CTA */}
    <section className="py-16 px-5 text-center bg-pink-50">

        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-5">
            Ready To Upgrade Your Style?
        </h2>

        <p className="text-gray-600 mb-7 max-w-xl mx-auto">
            Explore our exclusive fashion collection and
            find the perfect look for every occasion.
        </p>

        <Link to="/Products" className="bg-pink-600 text-white px-9 py-3 rounded-full font-bold hover:bg-purple-700 transition shadow-lg">
            Explore Collection
        </Link>

    </section>

</div>

        </>
    );
}
