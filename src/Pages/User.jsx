
import React from 'react';
import { Outlet, useParams } from 'react-router-dom';
import Hoc from '../Hoc/Hoc';

function User() {

    let { id } = useParams();

    let arr = JSON.parse(localStorage.getItem("arr")) || [];

    let obj = arr.find((x) => x.id == id);

    return (
        <>
        
<div className="pt-10">
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-100 p-5 sm:p-10">

        <div className="max-w-7xl mx-auto">

            {/* Page Heading */}
            <div className="mb-8">
                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold">
                    Dashboard / Users
                </span>

                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-4 mb-2">
                    User Management
                </h1>

                <p className="text-gray-500">
                    Manage your user data and records.
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-purple-100">

                {!id ? (

                    <div className="p-5 sm:p-8">
                        <Outlet />
                    </div>

                ) : obj ? (

                    <>

                        {/* Profile Header */}
                        <div className="relative overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 p-8 text-white">

                            <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-32 -right-10"></div>
                            <div className="absolute w-48 h-48 bg-white/10 rounded-full -bottom-32 -left-10"></div>

                            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">

                                {obj.image ? (

                                    <img
                                        src={obj.image}
                                        alt={obj.name}
                                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl ring-4 ring-pink-300/40"
                                    />

                                ) : (

                                    <div className="w-32 h-32 rounded-full bg-white text-pink-600 flex items-center justify-center text-4xl font-bold border-4 border-pink-200 shadow-xl">
                                        {obj.name?.charAt(0)}
                                    </div>

                                )}

                                <div className="text-center sm:text-left">

                                    <span className="bg-white/20 px-4 py-1 rounded-full text-sm">
                                        User Profile
                                    </span>

                                    <h2 className="text-3xl font-bold mt-3">
                                        {obj.name}
                                    </h2>

                                    <p className="text-pink-100 mt-2">
                                        User ID: #{obj.id}
                                    </p>

                                    <span className="inline-block mt-3 bg-white text-purple-700 px-4 py-1 rounded-full text-sm font-semibold capitalize shadow">
                                        {obj.gender}
                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* Personal Information */}
                        <div className="p-6 sm:p-10">

                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-gray-800">
                                    Personal Information
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    User details and basic information
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                                <div className="bg-gradient-to-br from-pink-50 to-white border border-pink-100 p-5 rounded-xl hover:shadow-lg hover:-translate-y-1 transition duration-300">
                                    <p className="text-pink-600 text-sm font-semibold">
                                        Full Name
                                    </p>
                                    <h4 className="font-bold text-gray-800 mt-2">
                                        {obj.name}
                                    </h4>
                                </div>

                                <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 p-5 rounded-xl hover:shadow-lg hover:-translate-y-1 transition duration-300">
                                    <p className="text-purple-600 text-sm font-semibold">
                                        Age
                                    </p>
                                    <h4 className="font-bold text-gray-800 mt-2">
                                        {obj.age}
                                    </h4>
                                </div>

                                <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-5 rounded-xl hover:shadow-lg hover:-translate-y-1 transition duration-300">
                                    <p className="text-blue-600 text-sm font-semibold">
                                        Email Address
                                    </p>
                                    <h4 className="font-bold text-gray-800 mt-2 break-all">
                                        {obj.email}
                                    </h4>
                                </div>

                                <div className="bg-gradient-to-br from-pink-50 to-white border border-pink-100 p-5 rounded-xl hover:shadow-lg hover:-translate-y-1 transition duration-300">
                                    <p className="text-pink-600 text-sm font-semibold">
                                        Gender
                                    </p>
                                    <h4 className="font-bold text-gray-800 mt-2 capitalize">
                                        {obj.gender}
                                    </h4>
                                </div>

                                <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-5 rounded-xl hover:shadow-lg hover:-translate-y-1 transition duration-300">
                                    <p className="text-blue-600 text-sm font-semibold">
                                        Date Of Birth
                                    </p>
                                    <h4 className="font-bold text-gray-800 mt-2">
                                        {obj.dob || "Not Available"}
                                    </h4>
                                </div>

                            </div>

                            {/* Batch */}
                            <div className="mt-9">

                                <h3 className="text-xl font-bold text-gray-800 mb-2">
                                    Selected Batch
                                </h3>

                                <p className="text-sm text-gray-500 mb-4">
                                    User's selected learning schedule
                                </p>

                                <div className="flex flex-wrap gap-3">

                                    {obj.batch?.map((item, index) => (

                                        <span
                                            key={index}
                                            className="bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 border border-pink-200 px-5 py-2 rounded-full font-semibold capitalize hover:shadow-md transition"
                                        >
                                            {item}
                                        </span>

                                    ))}

                                </div>

                            </div>

                            {/* Skills */}
                            <div className="mt-9">

                                <h3 className="text-xl font-bold text-gray-800 mb-2">
                                    Skills
                                </h3>

                                <p className="text-sm text-gray-500 mb-4">
                                    Technical skills and expertise
                                </p>

                                <div className="flex flex-wrap gap-3">

                                    {obj.skills?.map((item, index) => (

                                        <span
                                            key={index}
                                            className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border border-blue-200 px-5 py-2 rounded-lg font-bold uppercase hover:shadow-md transition"
                                        >
                                            {item}
                                        </span>

                                    ))}

                                </div>

                            </div>

                            {/* Bottom Decoration */}
                            <div className="mt-10 h-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"></div>

                        </div>

                    </>

                ) : (

                    <div className="p-10 text-center">

                        <div className="text-5xl mb-4">!</div>

                        <h2 className="text-2xl font-bold text-red-500">
                            User Not Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            The requested user information is unavailable.
                        </p>

                    </div>

                )}

            </div>

        </div>

    </div>
</div>

        </>
    );
}

export default User;
