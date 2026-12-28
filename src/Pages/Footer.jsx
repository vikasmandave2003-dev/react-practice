
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {

    return (

        <footer className="w-full bg-[#030817] text-white border-t-2 border-blue-500/50 pt-10">

            <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                {/* Brand */}
                <div>

                    <h2 className="text-3xl font-extrabold mb-5">
                        VIKAS <span className="text-blue-500">DEV</span>
                    </h2>

                    <p className="text-gray-400 leading-7 mb-5">
                        Discover the latest fashion trends with our exclusive
                        Men's and Women's collections. Shop your favorite
                        styles at the best prices.
                    </p>

                </div>

                {/* Quick Links */}
                <div>

                    <h3 className="text-xl font-bold mb-5">
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-gray-400">

                        <li>
                            <Link to="/Home" className="hover:text-blue-500 transition">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link to="/Service" className="hover:text-blue-500 transition">
                                Service
                            </Link>
                        </li>

                        <li>
                            <Link to="/About" className="hover:text-blue-500 transition">
                                About Us
                            </Link>
                        </li>

                        <li>
                            <Link to="/Contact" className="hover:text-blue-500 transition">
                                Contact Us
                            </Link>
                        </li>

                        <li>
                            <Link to="/Gallery" className="hover:text-blue-500 transition">
                                Gallery
                            </Link>
                        </li>

                    </ul>

                </div>

                {/* Categories */}
                <div>

                    <h3 className="text-xl font-bold mb-5">
                        Fashion Categories
                    </h3>

                    <ul className="space-y-3 text-gray-400">

                        <li>
                            <Link to="/Products/MenFashion" className="hover:text-blue-500 transition">
                                Men's Fashion
                            </Link>
                        </li>

                        <li>
                            <Link to="/Products/WomenFashion" className="hover:text-blue-500 transition">
                                Women's Fashion
                            </Link>
                        </li>

                        <li>
                            <Link to="/Products" className="hover:text-blue-500 transition">
                                All Products
                            </Link>
                        </li>

                        <li>
                            <Link to="/Products" className="hover:text-blue-500 transition">
                                Footwear Collection
                            </Link>
                        </li>

                        <li>
                            <Link to="/Products" className="hover:text-blue-500 transition">
                                Fashion Accessories
                            </Link>
                        </li>

                    </ul>

                </div>

                {/* Contact */}
                <div>

                    <h3 className="text-xl font-bold mb-5">
                        Contact Us
                    </h3>

                    <ul className="space-y-4 text-gray-400">

                        <li>
                            <span className="text-blue-500 font-bold">Email:</span>
                            <p>info@example.com</p>
                        </li>

                        <li>
                            <span className="text-blue-500 font-bold">Phone:</span>
                            <p>+91 9876543210</p>
                        </li>

                        <li>
                            <span className="text-blue-500 font-bold">Location:</span>
                            <p>Surat, India</p>
                        </li>

                    </ul>

                </div>

            </div>

            {/* Bottom Footer */}
            <div className="border-t border-blue-500/30 text-center py-6 px-4">

                <p className="text-gray-400 text-sm">
                    © 2026 <span className="text-blue-500 font-bold">VIKAS DEV</span>.
                    All Rights Reserved.
                </p>

                <p className="text-gray-500 text-sm mt-2">
                    Fashion For Everyone | Men's & Women's Collection
                </p>

            </div>

        </footer>

    );
}
