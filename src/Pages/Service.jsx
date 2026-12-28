
import React from 'react';
import { Link } from 'react-router-dom';

export default function Service() {

    let services = [
        {
            id: 1,
            title: "Men's Fashion",
            description: "Explore stylish shirts, t-shirts, jeans, jackets and more.",
            image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800"
        },
        {
            id: 2,
            title: "Women's Fashion",
            description: "Discover beautiful dresses, sarees, kurtis and tops.",
            image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800"
        },
        {
            id: 3,
            title: "Footwear Collection",
            description: "Find comfortable and fashionable shoes for every occasion.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
        },
        {
            id: 4,
            title: "Fashion Accessories",
            description: "Complete your look with stylish bags and accessories.",
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800"
        },
        {
            id: 5,
            title: "Men's Jackets",
            description: "Explore stylish jackets and winter wear for men.",
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800"
        },
        {
            id: 6,
            title: "Traditional Wear",
            description: "Discover elegant traditional outfits for special occasions.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"
        },
        {
            id: 7,
            title: "Party Wear Collection",
            description: "Find beautiful party outfits for every celebration.",
            image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800"
        },
        {
            id: 8,
            title: "Men's Accessories",
            description: "Shop stylish belts, watches and other fashion accessories.",
            image: "https://www.oswalsuitings.com/assets/img/home/men-formal5.jpg"
        }
    ];

    return (
        <>

<div className="w-full bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">

    {/* Hero Section */}
    
<section className="relative overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white text-center py-24 px-5  mb-20">

    {/* Background Design */}
    <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-24 -left-20"></div>
    <div className="absolute w-72 h-72 bg-white/10 rounded-full -bottom-40 -right-10"></div>
    <div className="absolute w-40 h-40 bg-pink-300/20 rounded-full top-10 right-20"></div>

    <div className="relative z-10 max-w-4xl mx-auto">

        {/* Gradient Badge */}
        <span className="inline-block bg-gradient-to-r from-pink-400/40 via-purple-400/40 to-blue-400/40 border border-white/30 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
            ✨ OUR SERVICES
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 mt-6">
            Experience The Best
            <span className="text-pink-200"> Fashion</span>
        </h1>

        {/* Description */}
        <p className="text-pink-100 max-w-2xl mx-auto leading-7 text-sm sm:text-base">
            Discover premium fashion collections with exceptional quality,
            modern designs and an unforgettable shopping experience.
            Explore our exclusive services and enjoy stylish shopping.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">

            <a href="#services"
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 border border-white/40 text-white px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300">
                Explore Services →
            </a>

            <a href="#contact-form"
                className="border border-white/70 bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full font-bold hover:bg-white hover:text-purple-700 transition duration-300">
                Contact Us
            </a>

        </div>

        {/* Features */}
        <div className="flex justify-center gap-8 mt-12 flex-wrap text-sm text-purple-100">
            <span>✦ Premium Quality</span>
            <span>✦ Latest Fashion</span>
            <span>✦ Best Shopping Experience</span>
        </div>

    </div>

</section>



    {/* Services Cards */}
    <div className="max-w-7xl mx-auto mb-24">

        <div className="mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">

            <div>
                <span className="text-pink-600 text-sm font-bold">
                    WHAT WE PROVIDE
                </span>

                <h2 className="text-3xl font-bold text-gray-900 mt-2">
                    What We <span className="text-pink-600">Offer</span>
                </h2>

                <p className="text-gray-500 mt-2">
                    Explore our exclusive fashion services.
                </p>
            </div>

            <span className="text-purple-600 text-sm font-semibold">
                Explore Our Collection →
            </span>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

            {services.map((item) => (

                <div
                    key={item.id}
                    className="group bg-white border border-pink-100 rounded-2xl overflow-hidden hover:border-pink-300 hover:-translate-y-2 transition-all duration-500 shadow-md hover:shadow-xl hover:shadow-pink-100"
                >

                    <div className="relative overflow-hidden">

                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

                        <span className="absolute top-4 left-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                            Premium
                        </span>

                    </div>


                    <div className="p-6">

                        <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pink-600 transition">
                            {item.title}
                        </h2>

                        <p className="text-gray-500 text-sm leading-7 mb-6">
                            {item.description}
                        </p>

                        <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-pink-200">
                            Read More →
                        </button>

                    </div>

                </div>

            ))}

        </div>

    </div>


    {/* Shopping Benefits */}
    <div className="max-w-7xl mx-auto mb-24">

        <div className="text-center mb-12">

            <span className="text-pink-600 font-bold text-sm">
                SHOP WITH CONFIDENCE
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
                Shopping <span className="text-pink-600">Benefits</span>
            </h2>

            <p className="text-gray-500 mt-3">
                Everything you need for a better shopping experience.
            </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
                {
                    icon: "🚚",
                    title: "Free Shipping",
                    desc: "Enjoy free delivery on eligible orders."
                },
                {
                    icon: "🔄",
                    title: "Easy Returns",
                    desc: "Simple and hassle-free return process."
                },
                {
                    icon: "🔒",
                    title: "Secure Payment",
                    desc: "Safe and secure payment experience."
                },
                {
                    icon: "🎧",
                    title: "24/7 Support",
                    desc: "Our team is always ready to help."
                }
            ].map((item, index) => (

                <div
                    key={index}
                    className="bg-white border border-pink-100 rounded-2xl p-7 text-center hover:bg-pink-50 hover:border-pink-300 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-lg"
                >

                    <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
                        {item.icon}
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                        {item.title}
                    </h3>

                    <p className="text-gray-500 text-sm leading-6">
                        {item.desc}
                    </p>

                </div>

            ))}

        </div>

    </div>


    {/* Why Choose Us */}
    <div className="max-w-7xl mx-auto mb-24 bg-gradient-to-br from-pink-50 via-white to-purple-50 border border-pink-100 rounded-3xl p-8 sm:p-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div>

                <span className="text-pink-600 font-bold text-sm">
                    WHY CHOOSE US
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-4 mb-6">
                    We Make Your Fashion
                    <span className="text-pink-600"> Experience Special</span>
                </h2>

                <p className="text-gray-500 leading-7 mb-8">
                    We believe fashion is more than just clothing.
                    Our goal is to provide quality products, modern
                    styles and excellent customer satisfaction.
                </p>


                {[
                    "Premium quality fashion collections",
                    "Latest trends and modern designs",
                    "Affordable prices for everyone",
                    "Customer satisfaction is our priority"
                ].map((item, index) => (

                    <div key={index} className="flex items-center gap-3 mb-5">

                        <span className="w-7 h-7 shrink-0 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold">
                            ✓
                        </span>

                        <p className="text-gray-700 font-medium text-sm sm:text-base">
                            {item}
                        </p>

                    </div>

                ))}


                <button className="mt-4 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-7 py-3 rounded-xl font-bold transition shadow-md hover:shadow-pink-200">
                    Discover More →
                </button>

            </div>


            <div className="grid grid-cols-2 gap-4">

                <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
                    className="w-full h-64 object-cover rounded-2xl"
                    alt="Fashion shopping"
                />

                <img
                    src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=600"
                    className="w-full h-64 object-cover rounded-2xl mt-8"
                    alt="Fashion collection"
                />

                <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600"
                    className="w-full h-64 object-cover rounded-2xl -mt-8"
                    alt="Fashion clothing"
                />

                <img
                    src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600"
                    className="w-full h-64 object-cover rounded-2xl"
                    alt="Fashion style"
                />

            </div>

        </div>

    </div>


    {/* How It Works */}
    <div className="max-w-7xl mx-auto mb-24">

        <div className="text-center mb-12">

            <span className="text-pink-600 font-bold text-sm">
                SIMPLE PROCESS
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
                How It <span className="text-purple-600">Works</span>
            </h2>

            <p className="text-gray-500 mt-3">
                Three simple steps to enjoy your shopping.
            </p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {[
                {
                    number: "01",
                    icon: "🛍️",
                    title: "Explore Products",
                    desc: "Discover your favourite fashion collections."
                },
                {
                    number: "02",
                    icon: "💳",
                    title: "Place Your Order",
                    desc: "Select your product and checkout securely."
                },
                {
                    number: "03",
                    icon: "📦",
                    title: "Get Your Delivery",
                    desc: "Receive your favourite fashion at your doorstep."
                }
            ].map((item, index) => (

                <div
                    key={index}
                    className="relative bg-white border border-pink-100 rounded-2xl p-8 text-center hover:border-purple-300 hover:shadow-xl hover:shadow-pink-100 hover:-translate-y-2 transition-all duration-300"
                >

                    <span className="absolute top-5 right-6 text-4xl font-extrabold text-pink-100">
                        {item.number}
                    </span>

                    <div className="w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6">
                        {item.icon}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {item.title}
                    </h3>

                    <p className="text-gray-500 text-sm leading-7">
                        {item.desc}
                    </p>

                </div>

            ))}

        </div>

    </div>


    {/* Statistics */}
    <div className="max-w-7xl mx-auto mb-24 bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-600 rounded-3xl py-12 px-6 shadow-xl shadow-pink-100">

        <div className="text-center mb-10">

            <h2 className="text-3xl font-bold text-white">
                Our Achievements
            </h2>

            <p className="text-pink-100 mt-3">
                Building trust through quality and service.
            </p>

        </div>


        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">

            {[
                { number: "10K+", title: "Happy Customers" },
                { number: "500+", title: "Fashion Products" },
                { number: "50+", title: "Premium Brands" },
                { number: "24/7", title: "Customer Support" }
            ].map((item, index) => (

                <div key={index} className="border-white/20 lg:border-r last:border-r-0">

                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                        {item.number}
                    </h3>

                    <p className="text-pink-100 text-sm font-medium">
                        {item.title}
                    </p>

                </div>

            ))}

        </div>

    </div>


    {/* Final CTA */}
    <div className="max-w-7xl mx-auto text-center bg-gradient-to-br from-pink-50 via-white to-purple-50 border border-pink-100 rounded-3xl p-10 sm:p-16 shadow-sm">

        <span className="inline-block text-pink-600 bg-pink-100 px-5 py-2 rounded-full text-sm font-bold">
            YOUR STYLE, YOUR CHOICE
        </span>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-6 mb-5">
            Ready to Upgrade Your Style?
        </h2>

        <p className="text-gray-500 max-w-xl mx-auto mb-8 leading-7">
            Discover the latest trends and redefine your fashion
            experience with our exclusive collections.
        </p>

        <Link
            to="/Products"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-9 py-4 rounded-xl font-bold transition-all duration-300 hover:shadow-lg hover:shadow-pink-200"
        >
            Explore Collection →
        </Link>

    </div>

</div>

        </>
    );
}
