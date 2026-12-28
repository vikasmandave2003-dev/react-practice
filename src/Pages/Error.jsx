
import React from "react";

export default function Error() {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
            <h1 className="text-8xl font-bold text-red-500">
                404
            </h1>
            <h2 className="text-3xl font-bold mt-3">
                Page Not Found!
            </h2>
            <p className="text-gray-500 mt-2">
                Sorry, the page you are looking for does not exist.
            </p>
            <a
                href="/Home"
                className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg">
                Go to Home
            </a>
        </div>
    );
}
