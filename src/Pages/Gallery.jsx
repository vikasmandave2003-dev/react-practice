
import React from "react";
import { Link } from "react-router-dom";

export default function Gallery() {

    let images = [
        {
            title: "Men Casual Fashion",
            image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800"
        },
        {
            title: "Women Western Fashion",
            image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800"
        },
        {
            title: "Men Formal Wear",
            image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800"
        },
        {
            title: "Women Traditional Wear",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"
        },
        {
            title: "Men Street Style",
            image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800"
        },
        {
            title: "Women Party Wear",
            image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800"
        }
    ];

    return (
        <>

<div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
    <section>
         <div className="relative overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white text-center py-24 px-5">

        <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-24 -left-20"></div>
        <div className="absolute w-72 h-72 bg-white/10 rounded-full -bottom-40 -right-10"></div>
        <div className="absolute w-40 h-40 bg-pink-300/20 rounded-full top-10 right-20"></div>

        <div className="relative z-10 max-w-4xl mx-auto">

            <span className="inline-block bg-gradient-to-r from-pink-400/40 via-purple-400/40 to-blue-400/40 border border-white/30 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                ✨ Explore Our Collection
            </span>

            <h1 className="text-4xl md:text-6xl font-bold mb-5 mt-6">
                Our Gallery
            </h1>

            <p className="text-pink-100 text-lg max-w-2xl mx-auto leading-8">
                Explore our exclusive Men's and Women's Fashion Collection.
                Discover your style with elegance, comfort and confidence.
            </p>

            <div className="flex justify-center gap-4 mt-8 flex-wrap">

                <a href="#gallery"
                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 border border-white/40 text-white px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300">
                    Explore Gallery →
                </a>

                <Link to="/"
                    className="border border-white/70 bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full font-bold hover:bg-white hover:text-purple-700 transition duration-300">
                    Back to Home
                </Link>

            </div>

            <div className="flex justify-center gap-8 mt-12 flex-wrap text-sm text-purple-100">
                <span>✦ Premium Fashion</span>
                <span>✦ Modern Collection</span>
                <span>✦ Unique Styles</span>
            </div>

        </div>
    </div>
    </section>
    {/* Gallery Section */}
    <section id="gallery" className="max-w-7xl mx-auto px-5 py-20">

        <div className="text-center mb-12">

            <span className="inline-block bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 text-purple-700 px-5 py-2 rounded-full font-bold text-sm">
                OUR FASHION WORLD
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-5">
                Discover Our Collection
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-7">
                Find the perfect fashion inspiration for every occasion.
                Explore styles that express your personality.
            </p>

            <div className="w-28 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full mx-auto mt-5"></div>

        </div>

        {/* Gallery Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {images.map((item, index) => (

                <div
                    key={index}
                    className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-purple-100 hover:shadow-2xl hover:-translate-y-2 transition duration-500"
                >

                    {/* Image */}
                    <div className="relative overflow-hidden">

                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-purple-950/70 via-purple-900/10 to-transparent opacity-70 group-hover:opacity-100 transition duration-500"></div>

                        {/* Gradient Collection Badge */}
                        <span className="absolute top-5 left-5 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-xl border border-white/30">
                            ✨ Collection {index + 1}
                        </span>

                        {/* Image Title */}
                        <div className="absolute bottom-5 left-5 text-white">
                            <h3 className="text-2xl font-bold">
                                {item.title}
                            </h3>
                            <p className="text-pink-100 text-sm mt-1">
                                Explore Latest Trends
                            </p>
                        </div>

                    </div>

                    {/* Card Content */}
                    <div className="p-6">

                        <h2 className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition">
                            {item.title}
                        </h2>

                        <p className="text-gray-500 mt-3 leading-7">
                            Explore our latest {item.title} collection.
                            Find your perfect style with us.
                        </p>

                        <div className="flex items-center justify-between mt-6 pt-5 border-t border-purple-100">

                            <span className="text-sm font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-transparent bg-clip-text">
                                Fashion Collection
                            </span>

                            <Link
                                to="/"
                                className="bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
                            >
                                Explore →
                            </Link>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    </section>

    {/* Fashion Categories */}
    <section className="py-20 px-5 bg-white">

        <div className="max-w-7xl mx-auto">

            <div className="text-center mb-12">

                <span className="text-pink-600 font-bold uppercase tracking-widest text-sm">
                    Fashion Categories
                </span>

                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-4">
                    Style For Every Moment
                </h2>

                <p className="text-gray-500 mt-4">
                    Discover different styles for your everyday lifestyle.
                </p>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                <div className="p-7 text-center rounded-2xl bg-gradient-to-br from-pink-100 to-pink-50 border border-pink-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <div className="text-5xl">👗</div>
                    <h3 className="font-bold text-xl text-pink-700 mt-5">Casual Wear</h3>
                    <p className="text-gray-500 text-sm mt-3">Comfortable everyday fashion.</p>
                </div>

                <div className="p-7 text-center rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 border border-purple-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <div className="text-5xl">👔</div>
                    <h3 className="font-bold text-xl text-purple-700 mt-5">Formal Wear</h3>
                    <p className="text-gray-500 text-sm mt-3">Elegant looks for special occasions.</p>
                </div>

                <div className="p-7 text-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <div className="text-5xl">👜</div>
                    <h3 className="font-bold text-xl text-blue-700 mt-5">Accessories</h3>
                    <p className="text-gray-500 text-sm mt-3">Complete your perfect look.</p>
                </div>

                <div className="p-7 text-center rounded-2xl bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 border border-purple-200 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <div className="text-5xl">👟</div>
                    <h3 className="font-bold text-xl text-purple-700 mt-5">Footwear</h3>
                    <p className="text-gray-500 text-sm mt-3">Step out with confidence.</p>
                </div>

            </div>

        </div>
    </section>

    {/* Why Choose Us */}
    <section className="max-w-7xl mx-auto px-5 py-20">

        <div className="text-center mb-12">

            <span className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 text-purple-700 px-5 py-2 rounded-full text-sm font-bold">
                WHY CHOOSE US
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-5">
                Fashion Meets Quality
            </h2>

            <p className="text-gray-500 mt-4">
                We bring style, comfort and confidence together.
            </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

            <div className="bg-white p-8 rounded-2xl border border-pink-100 shadow-md hover:shadow-xl transition">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 text-white text-2xl">
                    ✨
                </div>
                <h3 className="text-xl font-bold text-gray-800 mt-5">Unique Designs</h3>
                <p className="text-gray-500 mt-3 leading-7">
                    Discover unique designs and fashionable looks for every personality.
                </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-purple-100 shadow-md hover:shadow-xl transition">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 text-white text-2xl">
                    💎
                </div>
                <h3 className="text-xl font-bold text-gray-800 mt-5">Premium Quality</h3>
                <p className="text-gray-500 mt-3 leading-7">
                    Explore carefully selected fashion styles with quality and comfort.
                </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-blue-100 shadow-md hover:shadow-xl transition">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-pink-600 text-white text-2xl">
                    ❤️
                </div>
                <h3 className="text-xl font-bold text-gray-800 mt-5">Customer Love</h3>
                <p className="text-gray-500 mt-3 leading-7">
                    We focus on making your fashion experience simple and enjoyable.
                </p>
            </div>

        </div>

    </section>

    {/* Bottom Banner */}
    <section className="px-5 pb-20">

        <div className="relative max-w-7xl mx-auto overflow-hidden rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white text-center p-10 md:p-16 shadow-xl">

            <div className="absolute w-48 h-48 bg-white/10 rounded-full -top-24 -right-10"></div>
            <div className="absolute w-48 h-48 bg-white/10 rounded-full -bottom-28 -left-10"></div>

            <div className="relative z-10">

                <span className="bg-white/20 border border-white/20 px-5 py-2 rounded-full text-sm font-semibold">
                    YOUR STYLE, YOUR STORY
                </span>

                <h2 className="text-3xl md:text-5xl font-bold mt-6">
                    Find Your Perfect Style
                </h2>

                <p className="text-pink-100 mt-5 max-w-2xl mx-auto leading-8">
                    Fashion is more than clothing. It's a way to express yourself.
                    Explore our collections and discover your own style.
                </p>

                <Link
                    to="/Products"
                    className="inline-block mt-8 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 border border-white/40 text-white px-9 py-4 rounded-full font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300"
                >
                    Explore More →
                </Link>

            </div>
        </div>
    </section>

</div>


        </>
    );
}
