import React from "react";
import image from "../assets/fashion.jpg";

function Contact() {
  return (
    <>
      <div className="w-full bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        {/* Contact Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white text-center py-24 px-5">
          {/* Background Design */}
          <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-24 -left-20"></div>
          <div className="absolute w-72 h-72 bg-white/10 rounded-full -bottom-40 -right-10"></div>
          <div className="absolute w-40 h-40 bg-pink-300/20 rounded-full top-10 right-20"></div>

          <div className="relative z-10 max-w-4xl mx-auto">
            {/* Gradient Badge */}
            <span className="inline-block bg-gradient-to-r from-pink-400/40 via-purple-400/40 to-blue-400/40 border border-white/30 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
              ✨ We'd Love To Hear From You
            </span>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-bold mb-5 mt-6">
              Contact Us
            </h1>

            {/* Description */}
            <p className="text-pink-100 text-lg max-w-2xl mx-auto leading-8">
              Have a question or need assistance? Let's connect and make
              something amazing together. Our team is always ready to help you.
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-8 flex-wrap">
              <a
                href="#contact-form"
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 border border-white/40 text-white px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300"
              >
                Contact Now →
              </a>

              <a
                href="#fashion-collection"
                className="border border-white/70 bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full font-bold hover:bg-white hover:text-purple-700 transition duration-300"
              >
                Explore Collection
              </a>
            </div>

            {/* Features */}
            <div className="flex justify-center gap-8 mt-12 flex-wrap text-sm text-purple-100">
              <span>✦ 24/7 Customer Support</span>
              <span>✦ Quick Response</span>
              <span>✦ Friendly Assistance</span>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="max-w-7xl mx-auto px-5 py-20">
          <div className="text-center mb-14">
            <span className="text-pink-600 font-bold uppercase tracking-widest text-sm">
              Get Connected
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              We'd Love To Connect With You
            </h2>

            <p className="text-gray-500 mt-4">
              Reach out to us through any of the following channels.
            </p>
          </div>

          <div
            id="contact-info"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {/* Address */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-pink-100 text-center hover:-translate-y-2 hover:shadow-xl transition duration-300">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-pink-100 to-pink-200 text-pink-600 rounded-2xl flex items-center justify-center text-3xl">
                📍
              </div>

              <h3 className="text-xl font-bold mt-5 text-gray-800">
                Our Location
              </h3>

              <p className="text-gray-500 mt-3">Surat, Gujarat, India</p>

              <p className="text-pink-600 font-semibold mt-4 text-sm">
                Visit Our Store →
              </p>
            </div>

            {/* Phone */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100 text-center hover:-translate-y-2 hover:shadow-xl transition duration-300">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 rounded-2xl flex items-center justify-center text-3xl">
                📞
              </div>

              <h3 className="text-xl font-bold mt-5 text-gray-800">Call Us</h3>

              <p className="text-gray-500 mt-3">+91 9876543210</p>

              <p className="text-blue-600 font-semibold mt-4 text-sm">
                Call Anytime →
              </p>
            </div>

            {/* Email */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-purple-100 text-center hover:-translate-y-2 hover:shadow-xl transition duration-300">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600 rounded-2xl flex items-center justify-center text-3xl">
                ✉️
              </div>

              <h3 className="text-xl font-bold mt-5 text-gray-800">Email Us</h3>

              <p className="text-gray-500 mt-3">info@example.com</p>

              <p className="text-purple-600 font-semibold mt-4 text-sm">
                Send Email →
              </p>
            </div>
          </div>
        </section>

        {/* Fashion Collection Images */}
        <section
          id="fashion-collection"
          className="max-w-7xl mx-auto px-5 pb-20"
        >
          <div className="text-center mb-12">
            <span className="text-pink-600 font-bold uppercase tracking-widest text-sm">
              Our Fashion World
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              Explore Our Collections
            </h2>

            <p className="text-gray-500 mt-4">
              Discover your style with our latest fashion collections.
            </p>

            <div className="w-24 h-1.5 mx-auto mt-5 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {/* Men's Collection */}
            <div className="group relative overflow-hidden rounded-2xl shadow-lg h-80">
              <img
                src="https://www.oswalsuitings.com/assets/img/home/men-formal5.jpg"
                alt="Men Fashion Collection"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/20 to-transparent"></div>

              <div className="absolute bottom-0 left-0 p-7 text-white">
                <span className="bg-blue-500/80 px-3 py-1 rounded-full text-xs font-bold">
                  NEW STYLE
                </span>
                <h3 className="text-2xl font-bold mt-3">Men's Collection</h3>
                <p className="text-blue-100 mt-2">
                  Modern fashion for modern men.
                </p>
              </div>
            </div>

            {/* Women's Collection */}
            <div className="group relative overflow-hidden rounded-2xl shadow-lg h-80">
              <img
                src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
                alt="Women Fashion Collection"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-pink-950/90 via-pink-900/20 to-transparent"></div>

              <div className="absolute bottom-0 left-0 p-7 text-white">
                <span className="bg-pink-500/80 px-3 py-1 rounded-full text-xs font-bold">
                  TRENDING
                </span>
                <h3 className="text-2xl font-bold mt-3">Women's Collection</h3>
                <p className="text-pink-100 mt-2">
                  Elegant looks for every occasion.
                </p>
              </div>
            </div>

            {/* Accessories */}
            <div className="group relative overflow-hidden rounded-2xl shadow-lg h-80">
              <img
                src={image}
                alt="Fashion Accessories"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-900/20 to-transparent"></div>

              <div className="absolute bottom-0 left-0 p-7 text-white">
                <span className="bg-purple-500/80 px-3 py-1 rounded-full text-xs font-bold">
                  SPECIAL
                </span>
                <h3 className="text-2xl font-bold mt-3">Accessories</h3>
                <p className="text-purple-100 mt-2">
                  Complete your perfect look.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact-form" className="max-w-7xl mx-auto px-5 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <span className="text-pink-600 font-bold uppercase tracking-widest text-sm">
                Let's Talk
              </span>

              <h2 className="text-4xl font-bold text-gray-800 mt-4 mb-6">
                Have Something In Mind?
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-blue-600">
                  {" "}
                  Let's Discuss!
                </span>
              </h2>

              <p className="text-gray-500 leading-8 mb-8">
                We believe every great idea starts with a conversation. Share
                your thoughts, questions or feedback with us.
              </p>

              {/* Customer Support Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-5 rounded-xl shadow-sm border border-pink-100">
                  <div className="text-2xl mb-2">💬</div>
                  <h3 className="font-bold text-gray-800">Quick Support</h3>
                  <p className="text-gray-500 text-sm mt-2">
                    Friendly customer assistance.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100">
                  <div className="text-2xl mb-2">⭐</div>
                  <h3 className="font-bold text-gray-800">Best Experience</h3>
                  <p className="text-gray-500 text-sm mt-2">
                    We value every customer.
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 p-7 rounded-2xl border border-purple-100">
                <h3 className="text-xl font-bold text-gray-800 mb-5">
                  🕒 Business Hours
                </h3>

                <div className="space-y-4 text-gray-600">
                  <div className="flex justify-between gap-3 border-b border-purple-100 pb-3">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-blue-600">
                      9 AM - 6 PM
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 border-b border-purple-100 pb-3">
                    <span>Saturday</span>
                    <span className="font-semibold text-blue-600">
                      10 AM - 4 PM
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span>Sunday</span>
                    <span className="font-semibold text-pink-600">Closed</span>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-9">
                <h3 className="font-bold text-xl text-gray-800 mb-4">
                  Follow Us
                </h3>

                <div className="flex gap-4 flex-wrap">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center font-bold hover:bg-pink-600 hover:text-white hover:-translate-y-1 transition"
                  >
                    IG
                  </a>

                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition"
                  >
                    FB
                  </a>

                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold hover:bg-purple-600 hover:text-white hover:-translate-y-1 transition"
                  >
                    X
                  </a>

                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition"
                  >
                    IN
                  </a>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="relative bg-white p-7 md:p-10 rounded-3xl shadow-xl border border-purple-100">
              <div className="absolute top-0 left-10 right-10 h-1.5 rounded-b-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"></div>

              <h2 className="text-3xl font-bold text-gray-800 mb-3 mt-3">
                Send Us A Message
              </h2>

              <p className="text-gray-500 mb-8">
                Fill out the form and we will contact you soon.
              </p>

              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-semibold mb-2 text-gray-700">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="First name"
                      className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-2 text-gray-700">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Last name"
                      className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-gray-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-gray-700">
                    Subject
                  </label>
                  <select className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition">
                    <option>Select Subject</option>
                    <option>General Inquiry</option>
                    <option>Order Related</option>
                    <option>Product Information</option>
                    <option>Support</option>
                    <option>Business Proposal</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-gray-700">
                    Your Message
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Write your message here..."
                    className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  Send Message →
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Your information will only be used to respond to your inquiry.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 py-20 px-5">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-pink-600 font-bold uppercase tracking-widest text-sm">
                FAQ
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
                Frequently Asked Questions
              </h2>

              <p className="text-gray-500 mt-4">
                Here are some common questions that might help you.
              </p>
            </div>

            <div className="space-y-5">
              <div className="bg-white p-6 rounded-2xl shadow-md border border-pink-100 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-gray-800">
                  How can I contact your team?
                </h3>
                <p className="text-gray-500 mt-3 leading-7">
                  You can contact us through our contact form, email or phone
                  number.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md border border-blue-100 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-gray-800">
                  How long does it take to get a response?
                </h3>
                <p className="text-gray-500 mt-3 leading-7">
                  We usually respond to inquiries within one business day.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md border border-purple-100 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-gray-800">
                  Can I contact you on weekends?
                </h3>
                <p className="text-gray-500 mt-3 leading-7">
                  You can send us a message anytime. We will respond during
                  business hours.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md border border-pink-100 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-gray-800">
                  Can I ask about my fashion order?
                </h3>
                <p className="text-gray-500 mt-3 leading-7">
                  Yes, select Order Related in the subject field and share your
                  query.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white text-center py-16 px-5">
          <div className="absolute w-48 h-48 rounded-full bg-white/10 -top-24 left-10"></div>
          <div className="absolute w-48 h-48 rounded-full bg-white/10 -bottom-28 right-10"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>

            <p className="text-purple-100 mb-7">
              Don't hesitate to reach out. We are here to help!
            </p>

            <a
              href="#contact-form"
              className="inline-block bg-white text-purple-700 px-8 py-3 rounded-full font-bold hover:bg-pink-100 hover:-translate-y-1 transition duration-300 shadow-lg"
            >
              Get In Touch →
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
export default Contact;
