import React from "react";
import { Link } from "react-router-dom";
import { CylinderCarousel } from "@/Components/ui/cylinder-carousel";
import image from "../assets/fashion.jpg";

export default function Home() {
  const IMAGES = [
    {
      src: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80",
      title: "Evening Elegance",
      alt: "Elegant dark evening dress",
    },
    {
      src: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
      title: "Classic Couture",
      alt: "Classic couture outfit",
    },
    {
      src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
      title: "Urban Streetwear",
      alt: "Trendy urban shopping style",
    },
    {
      src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
      title: "Summer Breeze",
      alt: "Floral summer dress",
    },
    {
      src: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80",
      title: "Festive Saree",
      alt: "Traditional festive saree look",
    },
    {
      src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80",
      title: "Modern Chic",
      alt: "Modern chic fashion portrait",
    },
    {
      src: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
      title: "Minimal Luxe",
      alt: "Minimalist luxury dress",
    },
    {
      src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
      title: "Cocktail Glam",
      alt: "Glamorous cocktail dress",
    },
    {
      src: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=600&q=80",
      title: "Signature Coat",
      alt: "Stylish layered coat outfit",
    },
    {
      src: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&q=80",
      title: "Casual Trend",
      alt: "Casual everyday trendy outfit",
    },
    {
      src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
      title: "Studio Editorial",
      alt: "Editorial fashion look",
    },
    {
      src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80",
      title: "Timeless Grace",
      alt: "Timeless portrait fashion look",
    },
  ];
  return (
    <>
      <section className="relative isolate bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white px-5 pt-28 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-28 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-pink-300/25 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-blue-300/25 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-300/20 rounded-full blur-[120px]"></div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/30 text-pink-50 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-widest mb-8 shadow-lg mt-4">
              ✨ EXCLUSIVE FASHION COLLECTION
            </span>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.12] tracking-tight mb-7 text-white">
              Elevate Your
              <span className="block text-pink-200">Style Statement.</span>
            </h1>

            {/* Description */}
            <p className="text-indigo-50/90 text-base sm:text-lg leading-8 max-w-lg mx-auto md:mx-0 mb-9">
              Discover the perfect blend of elegance and modern fashion. Explore
              exclusive collections that reflect your personality and make every
              moment unforgettable.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <Link
                to="/Shop"
                className="group inline-flex justify-center items-center gap-3 bg-white text-[#6732A5] px-8 py-4 rounded-full font-extrabold shadow-xl shadow-indigo-950/20 hover:bg-pink-100 hover:-translate-y-1 transition-all duration-300"
              >
                Shop Collection
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>

              <Link
                to="/Gallery"
                className="inline-flex justify-center items-center gap-3 bg-[#31206B]/25 backdrop-blur-md border border-white/50 text-white hover:bg-white/20 px-8 py-4 rounded-full font-bold transition-all duration-300"
              >
                Explore Gallery
              </Link>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/30">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-pink-200">
                  100%
                </h3>
                <p className="text-xs sm:text-sm text-indigo-50/85 mt-2 font-medium">
                  Premium Quality
                </p>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-pink-200">
                  New
                </h3>
                <p className="text-xs sm:text-sm text-indigo-50/85 mt-2 font-medium">
                  Latest Trends
                </p>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-pink-200">
                  Luxury
                </h3>
                <p className="text-xs sm:text-sm text-indigo-50/85 mt-2 font-medium">
                  Unique Styles
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative max-w-xl mx-auto w-full mt-4 md:mt-0">
            {/* Image Glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-pink-300/50 via-purple-300/40 to-blue-300/50 rounded-[2.5rem] blur-2xl"></div>

            {/* Image Container */}

            <div className="relative w-full max-w-[650px] mx-auto px-6 py-12">
              {/* Background Glow */}
              <div className="absolute inset-10 bg-pink-400/40 blur-[80px] rounded-full"></div>

              {/* Main Card */}
              <div className="relative p-2 rounded-[2rem] bg-gradient-to-br from-white/50 via-white/10 to-pink-300/30 border border-white/50 shadow-2xl">
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/3] sm:aspect-[4/3]">
                  <img
                    src={image}
                    alt="Premium Women's Fashion Collection"
                    className="w-full h-full object-cover object-[center_30%] 
                     sm:object-center hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10"></div>

                  {/* Top Label */}
                  <div className="absolute top-3 left-3 sm:top-5 sm:left-5 z-10">
                    <span
                      className="bg-white/20 backdrop-blur-lg border border-pink-500 
                      text-white text-[9px] sm:text-xs font-bold tracking-[2px] sm:tracking-[3px] 
                      px-2 py-1.5 sm:px-4 sm:py-2 rounded-full"
                    >
                      EXCLUSIVE COLLECTION
                    </span>
                  </div>

                  {/* Bottom Text */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs sm:text-sm tracking-[4px] text-pink-200 font-semibold mb-2">
                      THE ART OF ELEGANCE
                    </p>

                    <h2 className="text-2xl sm:text-4xl font-extrabold">
                      Redefine Your Style.
                    </h2>

                    <p className="text-sm text-white/80 mt-2 pb-3 font-semibold">
                      Discover beauty in every detail.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating New Arrival Badge */}
              <div className="absolute top-5 right-8 sm:right-12 bg-gradient-to-br from-[#3b235d] to-[#8b367e] text-white px-4 py-2 rounded-2xl shadow-xl border border-white/30 rotate-3 z-10">
                <p className="text-xs font-bold tracking-widest">
                  NEW ARRIVALS
                </p>

                <p className="text-lg font-extrabold text-pink-200">2026</p>
              </div>

              {/* Bottom Floating Card */}
              <div className="absolute bottom-3 left-8 sm:left-12 bg-gradient-to-br from-[#3b235d] via-[#8b367e] to-pink-500 px-4 py-3 rounded-2xl shadow-xl border border-white/30 z-10">
                <p className="text-[10px] text-pink-100 tracking-widest font-semibold">
                  YOUR STYLE, YOUR IDENTITY
                </p>

                <h3 className="text-lg font-extrabold text-white mt-1">
                  Be Extraordinary ✨
                </h3>
              </div>
              {/* Decorative Line */}
              <div className="absolute top-1/2 right-3 w-1 h-20 bg-gradient-to-b from-pink-300 to-red-600 rounded-full hidden sm:block"></div>
            </div>

            {/* Floating Label */}
            <div className="absolute -bottom-6 -left-3 sm:-left-8 bg-white text-[#30204F] px-5 py-4 rounded-2xl shadow-2xl border border-pink-100">
              <p className="text-xs text-slate-500 font-semibold">
                YOUR STYLE, YOUR IDENTITY
              </p>

              <h3 className="text-lg font-extrabold text-[#A83280]">
                Be Extraordinary ✨
              </h3>
            </div>

            {/* Top Floating Badge */}
            <div className="absolute -top-5 -right-3 sm:-right-6 bg-[#30204F]/70 backdrop-blur-xl border border-white/30 px-4 py-3 rounded-xl shadow-lg">
              <p className="text-xs font-bold tracking-widest text-white">
                NEW ARRIVALS
              </p>

              <p className="text-pink-200 text-sm font-semibold">
                2026 Collection
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 px-5 bg-[#FBF7FA] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-pink-700 text-sm font-bold tracking-[4px] uppercase">
              The Flavora Experience
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#30204F] mt-5 leading-tight">
              Fashion That Feels
              <span className="block text-pink-600">As Good As It Looks.</span>
            </h2>

            <p className="text-gray-500 mt-6 leading-8">
              We believe shopping should be more than just a purchase. Discover
              exceptional quality, effortless comfort and a shopping experience
              designed around you.
            </p>

            <div className="w-20 h-1 bg-pink-600 rounded-full mx-auto mt-7"></div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="group relative bg-white p-8 rounded-2xl border border-gray-100 hover:border-pink-200 hover:shadow-2xl hover:shadow-pink-100 transition-all duration-500">
              <div className="flex justify-between items-center">
                <span className="text-4xl">✦</span>
                <span className="text-sm font-bold text-gray-300">01</span>
              </div>

              <h3 className="text-xl font-extrabold text-[#30204F] mt-9 mb-3 group-hover:text-pink-600 transition">
                Premium Quality
              </h3>

              <p className="text-gray-500 text-sm leading-7">
                Carefully selected fabrics and beautiful details that make every
                outfit special.
              </p>

              <div className="w-0 group-hover:w-full h-1 bg-pink-600 mt-7 transition-all duration-500"></div>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-white p-8 rounded-2xl border border-gray-100 hover:border-pink-200 hover:shadow-2xl hover:shadow-pink-100 transition-all duration-500">
              <div className="flex justify-between items-center">
                <span className="text-4xl">♡</span>
                <span className="text-sm font-bold text-gray-300">02</span>
              </div>

              <h3 className="text-xl font-extrabold text-[#30204F] mt-9 mb-3 group-hover:text-pink-600 transition">
                Unique Collections
              </h3>

              <p className="text-gray-500 text-sm leading-7">
                Explore exclusive styles and modern trends that express your
                personality and style.
              </p>

              <div className="w-0 group-hover:w-full h-1 bg-pink-600 mt-7 transition-all duration-500"></div>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-white p-8 rounded-2xl border border-gray-100 hover:border-pink-200 hover:shadow-2xl hover:shadow-pink-100 transition-all duration-500">
              <div className="flex justify-between items-center">
                <span className="text-4xl">↗</span>
                <span className="text-sm font-bold text-gray-300">03</span>
              </div>

              <h3 className="text-xl font-extrabold text-[#30204F] mt-9 mb-3 group-hover:text-pink-600 transition">
                Easy Shopping
              </h3>

              <p className="text-gray-500 text-sm leading-7">
                Enjoy a smooth shopping experience with simple browsing and easy
                ordering.
              </p>

              <div className="w-0 group-hover:w-full h-1 bg-pink-600 mt-7 transition-all duration-500"></div>
            </div>

            {/* Feature 4 */}
            <div className="group relative bg-white p-8 rounded-2xl border border-gray-100 hover:border-pink-200 hover:shadow-2xl hover:shadow-pink-100 transition-all duration-500">
              <div className="flex justify-between items-center">
                <span className="text-4xl">✧</span>
                <span className="text-sm font-bold text-gray-300">04</span>
              </div>

              <h3 className="text-xl font-extrabold text-[#30204F] mt-9 mb-3 group-hover:text-pink-600 transition">
                Customer First
              </h3>

              <p className="text-gray-500 text-sm leading-7">
                Your satisfaction matters. We are here to make every shopping
                moment special.
              </p>

              <div className="w-0 group-hover:w-full h-1 bg-pink-600 mt-7 transition-all duration-500"></div>
            </div>
          </div>

          {/* Bottom Highlight */}
          <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-5 bg-[#30204F] rounded-2xl px-8 py-7 text-white">
            <div>
              <p className="text-pink-300 text-xs font-bold tracking-[3px]">
                YOUR STYLE, OUR PASSION
              </p>

              <h3 className="text-2xl font-extrabold mt-2">
                Discover Fashion Beyond Trends.
              </h3>
            </div>

            <Link
              to="/Shop"
              className="shrink-0 bg-pink-600 hover:bg-pink-700 px-8 py-4 rounded-full font-bold transition duration-300 hover:-translate-y-1"
            >
              Explore Collection →
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Shop By Category */}

      <section className="bg-[#faf9f7] py-24 px-5 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-5">
            <div>
              <p className="text-xs tracking-[5px] uppercase text-gray-500 font-semibold">
                Curated Collections
              </p>

              <h2 className="text-4xl md:text-6xl font-serif text-[#24211f] mt-4">
                Shop by <span className="italic">Category.</span>
              </h2>
            </div>

            <p className="text-gray-500 max-w-sm text-sm leading-7">
              Thoughtfully selected styles for every occasion. Find the pieces
              that express your personality.
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Women */}
            <Link
              to="/Shop"
              className="group relative overflow-hidden bg-white"
            >
              <div className="relative h-[360px] md:h-[480px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000"
                  alt="Women's collection"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-2 text-xs tracking-widest text-black">
                  01
                </span>
              </div>

              <div className="flex items-center justify-between py-5 border-b border-gray-300">
                <div>
                  <h3 className="text-2xl font-serif text-[#24211f]">Women</h3>
                  <p className="text-xs text-gray-500 mt-1 tracking-wide">
                    Elegant styles & everyday essentials
                  </p>
                </div>

                <span className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-black group-hover:text-white transition">
                  ↗
                </span>
              </div>
            </Link>

            {/* Men */}
            <Link
              to="/Shop"
              className="group relative overflow-hidden bg-white"
            >
              <div className="relative h-[360px] md:h-[480px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1000"
                  alt="Men's collection"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-2 text-xs tracking-widest text-black">
                  02
                </span>
              </div>

              <div className="flex items-center justify-between py-5 border-b border-gray-300">
                <div>
                  <h3 className="text-2xl font-serif text-[#24211f]">Men</h3>
                  <p className="text-xs text-gray-500 mt-1 tracking-wide">
                    Modern fits & timeless classics
                  </p>
                </div>

                <span className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-black group-hover:text-white transition">
                  ↗
                </span>
              </div>
            </Link>

            {/* Kids */}
            <Link
              to="/Shop"
              className="group relative overflow-hidden bg-white"
            >
              <div className="relative h-[360px] md:h-[480px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=1000"
                  alt="Kids collection"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-2 text-xs tracking-widest text-black">
                  03
                </span>
              </div>

              <div className="flex items-center justify-between py-5 border-b border-gray-300">
                <div>
                  <h3 className="text-2xl font-serif text-[#24211f]">Kids</h3>
                  <p className="text-xs text-gray-500 mt-1 tracking-wide">
                    Playful fashion for little ones
                  </p>
                </div>

                <span className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-black group-hover:text-white transition">
                  ↗
                </span>
              </div>
            </Link>

            {/* Accessories */}
            <Link
              to="/Shop"
              className="group relative overflow-hidden bg-white"
            >
              <div className="relative h-[360px] md:h-[480px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
                  alt="Accessories collection"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-2 text-xs tracking-widest text-black">
                  04
                </span>
              </div>

              <div className="flex items-center justify-between py-5 border-b border-gray-300">
                <div>
                  <h3 className="text-2xl font-serif text-[#24211f]">
                    Accessories
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 tracking-wide">
                    The details that define your style
                  </p>
                </div>

                <span className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-black group-hover:text-white transition">
                  ↗
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-5 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="overflow-hidden rounded-2xl shadow-xl group">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
              alt="Fashion Store"
              className="w-full h-[450px] object-cover group-hover:scale-105 transition duration-700"
            />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block bg-pink-100 text-pink-700 px-5 py-2 rounded-full text-sm font-bold mb-5">
              ABOUT OUR BRAND
            </span>

            <h2 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Discover Your Style,
              <span className="text-pink-600"> Define Your Fashion</span>
            </h2>

            <p className="text-gray-600 mb-5 leading-8">
              Welcome to our fashion world! We believe that fashion is more than
              just clothing. It is a way to express your personality, confidence
              and unique style.
            </p>

            <p className="text-gray-600 mb-8 leading-8">
              Our collection brings you the latest trends, premium quality
              fabrics and stylish outfits for every occasion. We make fashion
              simple, comfortable and affordable.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-5 mb-8">
              <div>
                <h3 className="text-2xl font-extrabold text-pink-600">100%</h3>
                <p className="text-gray-600 text-sm font-medium">
                  Quality Products
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-pink-600">24/7</h3>
                <p className="text-gray-600 text-sm font-medium">
                  Customer Support
                </p>
              </div>
            </div>

            <Link
              to="/About"
              className="inline-block bg-pink-700 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-pink-900 hover:-translate-y-1 transition duration-300"
            >
              Discover More →
            </Link>
          </div>
        </div>
      </section>
      <section
        className="relative py-28 px-5 text-center overflow-hidden bg-fixed bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/65"></div>

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-block bg-pink-500/20 text-pink-300 px-5 py-2 rounded-full text-sm font-bold mb-5">
            NEW FASHION COLLECTION
          </span>

          <h2 className="text-3xl md:text-5xl text-white font-extrabold mb-6 leading-tight">
            Upgrade Your Style With
            <span className="text-pink-400"> Latest Fashion Trends</span>
          </h2>

          <p className="text-gray-200 text-base md:text-lg mb-9 leading-8">
            Discover the latest trends, explore exclusive collections and
            express your personality with our stylish fashion.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/Shop"
              className="inline-block bg-pink-600 text-white px-9 py-4 rounded-full font-bold shadow-lg hover:bg-pink-700 hover:-translate-y-1 transition duration-300"
            >
              Shop Now →
            </Link>

            <Link
              to="/Contact"
              className="inline-block border-2 border-white text-white px-9 py-4 rounded-full font-bold hover:bg-white hover:text-black transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      <section className="relative py-24 px-5 bg-gradient-to-br from-pink-50 via-white to-rose-50 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-10 right-0 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-rose-200/30 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="absolute -inset-3 bg-gradient-to-r from-pink-500/30 via-fuchsia-500/20 to-rose-500/30 rounded-[2rem] blur-2xl opacity-50"></div>

            <div className="relative bg-gradient-to-b from-white via-pink-50/40 to-rose-100/50 rounded-3xl shadow-2xl shadow-pink-200/50 border border-pink-100/80 overflow-hidden pt-5 pb-10">
              <div className="flex justify-center mb-2">
                <span className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-pink-100 text-pink-700 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-wide shadow-sm">
                  Drag to rotate • Hover to pause
                </span>
              </div>

              <CylinderCarousel
                images={IMAGES}
                cardWidth={185}
                gap={16}
                animationDuration={30}
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-xl shadow-pink-200/60 border border-pink-100 flex items-center gap-3 whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-600 animate-pulse"></span>
              <div>
                <h3 className="text-pink-700 font-bold text-sm leading-tight">
                  Elegant Fashion
                </h3>
                <p className="text-gray-500 text-xs">12 Curated Looks</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="text-center md:text-left mt-6 md:mt-0">
            <span className="inline-block bg-pink-100 text-pink-700 px-5 py-2 rounded-full text-sm font-bold mb-5">
              OUR FASHION COLLECTION
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Discover Your
              <span className="text-pink-700"> Perfect Style </span>
              With Us
            </h2>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              Explore our exclusive women's fashion collection, featuring
              elegant dresses, trendy outfits and beautiful styles. Discover the
              latest fashion trends and express your unique personality with
              confidence.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-9">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="bg-pink-100 text-pink-700 w-8 h-8 flex items-center justify-center rounded-full font-bold">
                  ✓
                </span>
                <p className="text-gray-700 font-medium">
                  Latest Women's Fashion Trends
                </p>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="bg-pink-100 text-pink-700 w-8 h-8 flex items-center justify-center rounded-full font-bold">
                  ✓
                </span>
                <p className="text-gray-700 font-medium">
                  Elegant Dresses & Stylish Outfits
                </p>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="bg-pink-100 text-pink-700 w-8 h-8 flex items-center justify-center rounded-full font-bold">
                  ✓
                </span>
                <p className="text-gray-700 font-medium">
                  Premium Quality & Comfort
                </p>
              </div>
            </div>

            {/* Button */}
            <Link
              to="/Gallery"
              className="inline-block bg-pink-700 text-white px-9 py-4 rounded-xl font-bold shadow-lg shadow-pink-700/20 hover:bg-pink-900 hover:-translate-y-1 hover:shadow-xl transition duration-300"
            >
              Explore Collection →
            </Link>
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS SECTION */}
      <section className="py-24 px-5 bg-[#FBF7FA]">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <span className="text-pink-600 font-bold text-sm tracking-[4px]">
              MOST LOVED STYLES
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#30204F] mt-4">
              Trending Products
              <span className="text-pink-600">.</span>
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Explore our most popular fashion picks and discover styles
              everyone is loving right now.
            </p>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product 1 */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-500">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
                  alt="Elegant Dress"
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-4 left-4 bg-pink-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                  BEST SELLER
                </span>
              </div>

              <div className="p-5">
                <p className="text-pink-600 text-xs font-bold tracking-widest">
                  WOMEN FASHION
                </p>

                <h3 className="text-lg font-bold text-[#30204F] mt-2">
                  Elegant Party Dress
                </h3>

                <div className="text-amber-500 mt-2">
                  ★★★★★ <span className="text-gray-400 text-xs">(120)</span>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <span className="text-xl font-extrabold text-pink-600">
                    ₹1,499
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹2,499
                  </span>
                  <span className="text-xs font-bold text-green-600">
                    40% OFF
                  </span>
                </div>

                <Link
                  to="/Shop"
                  className="block text-center bg-[#30204F] text-white py-3 rounded-xl mt-5 font-bold hover:bg-pink-600 transition"
                >
                  Shop Now →
                </Link>
              </div>
            </div>

            {/* Product 2 */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-500">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
                  alt="Casual Outfit"
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-4 left-4 bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                  TRENDING
                </span>
              </div>

              <div className="p-5">
                <p className="text-purple-600 text-xs font-bold tracking-widest">
                  CASUAL WEAR
                </p>

                <h3 className="text-lg font-bold text-[#30204F] mt-2">
                  Modern Casual Outfit
                </h3>

                <div className="text-amber-500 mt-2">
                  ★★★★★ <span className="text-gray-400 text-xs">(98)</span>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <span className="text-xl font-extrabold text-pink-600">
                    ₹1,199
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹1,999
                  </span>
                  <span className="text-xs font-bold text-green-600">
                    40% OFF
                  </span>
                </div>

                <Link
                  to="/Shop"
                  className="block text-center bg-[#30204F] text-white py-3 rounded-xl mt-5 font-bold hover:bg-pink-600 transition"
                >
                  Shop Now →
                </Link>
              </div>
            </div>

            {/* Product 3 */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-500">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"
                  alt="Summer Dress"
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-4 left-4 bg-pink-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                  NEW ARRIVAL
                </span>
              </div>

              <div className="p-5">
                <p className="text-pink-600 text-xs font-bold tracking-widest">
                  SUMMER COLLECTION
                </p>

                <h3 className="text-lg font-bold text-[#30204F] mt-2">
                  Floral Summer Dress
                </h3>

                <div className="text-amber-500 mt-2">
                  ★★★★★ <span className="text-gray-400 text-xs">(85)</span>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <span className="text-xl font-extrabold text-pink-600">
                    ₹999
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹1,499
                  </span>
                  <span className="text-xs font-bold text-green-600">
                    33% OFF
                  </span>
                </div>

                <Link
                  to="/Shop"
                  className="block text-center bg-[#30204F] text-white py-3 rounded-xl mt-5 font-bold hover:bg-pink-600 transition"
                >
                  Shop Now →
                </Link>
              </div>
            </div>

            {/* Product 4 */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-500">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600"
                  alt="Fashion Outfit"
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-4 left-4 bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                  POPULAR
                </span>
              </div>

              <div className="p-5">
                <p className="text-purple-600 text-xs font-bold tracking-widest">
                  PREMIUM STYLE
                </p>

                <h3 className="text-lg font-bold text-[#30204F] mt-2">
                  Premium Fashion Outfit
                </h3>

                <div className="text-amber-500 mt-2">
                  ★★★★★ <span className="text-gray-400 text-xs">(150)</span>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <span className="text-xl font-extrabold text-pink-600">
                    ₹1,799
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹2,999
                  </span>
                  <span className="text-xs font-bold text-green-600">
                    40% OFF
                  </span>
                </div>

                <Link
                  to="/Shop"
                  className="block text-center bg-[#30204F] text-white py-3 rounded-xl mt-5 font-bold hover:bg-pink-600 transition"
                >
                  Shop Now →
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Button */}
          <div className="text-center mt-14">
            <Link
              to="/Shop"
              className="inline-block bg-gradient-to-r from-pink-600 to-purple-600 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              View All Products →
            </Link>
          </div>
        </div>
      </section>
      {/* TRENDING PRODUCTS SECTION END */}

      {/* CUSTOMER REVIEWS SECTION */}
      <section className="py-24 px-5 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <span className="text-pink-600 font-bold text-sm tracking-[4px]">
              CUSTOMER STORIES
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#30204F] mt-4">
              What Our Customers Say
              <span className="text-pink-600">.</span>
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Real style, real experiences. See why customers love shopping with
              us.
            </p>
          </div>

          {/* Reviews */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-[#FBF7FA] p-8 rounded-3xl hover:-translate-y-2 transition duration-300 shadow-sm hover:shadow-xl">
              <div className="text-amber-500 text-xl mb-5">★★★★★</div>

              <p className="text-gray-600 leading-8">
                "Absolutely loved the quality and design! The outfit looks even
                more beautiful in person. Definitely shopping again."
              </p>

              <div className="flex items-center gap-4 mt-8">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
                  alt="Priya Sharma"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-[#30204F]">Priya Sharma</h3>
                  <p className="text-sm text-gray-400">Verified Customer</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-[#FBF7FA] p-8 rounded-3xl hover:-translate-y-2 transition duration-300 shadow-sm hover:shadow-xl">
              <div className="text-amber-500 text-xl mb-5">★★★★★</div>

              <p className="text-gray-600 leading-8">
                "Beautiful collection, affordable prices and amazing experience.
                I found exactly what I was looking for!"
              </p>

              <div className="flex items-center gap-4 mt-8">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
                  alt="Rahul Patel"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-[#30204F]">Rahul Patel</h3>
                  <p className="text-sm text-gray-400">Verified Customer</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-[#FBF7FA] p-8 rounded-3xl hover:-translate-y-2 transition duration-300 shadow-sm hover:shadow-xl">
              <div className="text-amber-500 text-xl mb-5">★★★★★</div>

              <p className="text-gray-600 leading-8">
                "The designs are so trendy and comfortable. The shopping
                experience was smooth and I am very happy with my purchase."
              </p>

              <div className="flex items-center gap-4 mt-8">
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150"
                  alt="Anjali Mehta"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-[#30204F]">Anjali Mehta</h3>
                  <p className="text-sm text-gray-400">Verified Customer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-center">
            <div>
              <h3 className="text-3xl font-extrabold text-pink-600">5K+</h3>
              <p className="text-gray-500 mt-2 text-sm">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-pink-600">4.9/5</h3>
              <p className="text-gray-500 mt-2 text-sm">Customer Rating</p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-pink-600">1K+</h3>
              <p className="text-gray-500 mt-2 text-sm">Products Sold</p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-pink-600">98%</h3>
              <p className="text-gray-500 mt-2 text-sm">Happy Reviews</p>
            </div>
          </div>
        </div>
      </section>
      {/* CUSTOMER REVIEWS SECTION END */}
    </>
  );
}
