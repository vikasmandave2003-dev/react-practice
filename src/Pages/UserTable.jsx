import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function UserTable() {
  let navigate = useNavigate();

  let [arr, setarr] = useState(JSON.parse(localStorage.getItem("arr")) || []);

  function deleteUser(id) {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      iconColor: "#DC2626",
      width: "320px",
      padding: "1rem",
      showCancelButton: true,
      confirmButtonColor: "#DC2626",
      cancelButtonColor: "#64748B",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      customClass: {
        popup: "!max-w-[90vw] !rounded-2xl",
        title: "!text-base sm:!text-xl",
        htmlContainer: "!text-sm",
        confirmButton: "!text-sm !px-3 !py-2",
        cancelButton: "!text-sm !px-3 !py-2",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        let newarr = arr.filter((x) => x.id !== id);

        localStorage.setItem("arr", JSON.stringify(newarr));

        setarr(newarr);

        Swal.fire({
          title: "Deleted!",
          text: "Your data has been deleted.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  }

  return (
    <>
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 shadow-sm pt-16">
        <table className="w-full min-w-[1100px] text-left border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white">
              <th className="px-5 py-4 font-semibold">Id</th>
              <th className="px-5 py-4 font-semibold">Image</th>
              <th className="px-5 py-4 font-semibold">Name</th>
              <th className="px-5 py-4 font-semibold">Age</th>
              <th className="px-5 py-4 font-semibold">Email</th>
              <th className="px-5 py-4 font-semibold">Password</th>
              <th className="px-5 py-4 font-semibold">Confirm Password</th>
              <th className="px-5 py-4 font-semibold">Gender</th>
              <th className="px-5 py-4 font-semibold">Birth Date</th>
              <th className="px-5 py-4 font-semibold">Batch</th>
              <th className="px-5 py-4 font-semibold">Skills</th>
              <th className="px-5 py-4 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {arr.map((x, index) => (
              <tr
                key={x.id ?? index}
                onClick={() => navigate(`/User/${x.id}`)}
                className="cursor-pointer hover:bg-indigo-50 transition duration-200"
              >
                <td className="px-5 py-4 font-semibold text-gray-700">
                  {x.id}
                </td>

                <td className="px-5 py-4">
                  {x.image && (
                    <img
                      src={x.image}
                      alt={x.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-indigo-200"
                    />
                  )}
                </td>

                <td className="px-5 py-4 font-semibold text-gray-800">
                  {x.name}
                </td>

                <td className="px-5 py-4 text-gray-600">{x.age}</td>

                <td className="px-5 py-4 text-gray-600">{x.email}</td>

                <td className="px-5 py-4 text-gray-600">{"••••••••"}</td>

                <td className="px-5 py-4 text-gray-600">{"••••••••"}</td>

                <td className="px-5 py-4">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                    {x.gender}
                  </span>
                </td>
                <td className="px-5 py-4 text-gray-600">{x.dob}</td>
                <td className="px-5 py-4 text-gray-600">
                  {x.batch?.join(", ")}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {x.skills?.join(", ")}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    {/* Edit Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/User/Form/${x.id}`);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                    >
                      Edit
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteUser(x.id);
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {arr.length === 0 && (
              <tr>
                <td
                  colSpan="11"
                  className="text-center py-10 text-gray-500 font-semibold"
                >
                  No User Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
