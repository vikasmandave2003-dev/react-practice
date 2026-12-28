import validJson from "../Validation.json";
import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

export default function Form() {
  let navigate = useNavigate();
  let { id } = useParams();

  let imageRef = useRef(null);

  let [obj, setobj] = useState({});
  let [arr, setarr] = useState(
    () => JSON.parse(localStorage.getItem("arr")) || [],
  );
  let [blankobj, setblankobj] = useState({});
  let [count, setcount] = useState(
    () => JSON.parse(localStorage.getItem("count")) || 0,
  );
  let [editid, seteditid] = useState(null);
  let [errorObj, setErrorObj] = useState({});

  // LocalStorage Update
  useEffect(() => {
    console.log("Component Update");

    localStorage.setItem("arr", JSON.stringify(arr));
    localStorage.setItem("count", JSON.stringify(count));
  }, [arr, count]);

  // Component Unmount
  useEffect(() => {
    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  // Input Change
  function inputchange(e) {
    if (e.target.type == "checkbox") {
      obj[e.target.name] = obj[e.target.name] || [];
      blankobj[e.target.name] = [];
      if (e.target.checked) {
        obj[e.target.name].push(e.target.value);
      } else {
        obj[e.target.name] = obj[e.target.name].filter(
          (x) => x != e.target.value,
        );
      }
    } else {
      obj[e.target.name] = e.target.value;
      blankobj[e.target.name] = "";
    }

    setobj({ ...obj });
    setblankobj({ ...blankobj });
    CheckValidation(e.target.name);
    if (e.target.name == "password") {
      CheckValidation("Cpassword");
    }
  }
  // Validation
  function CheckValidation(name) {
    let validObj = validJson.find((x) => x.name == name);
    if (!validObj) return true;
    let isValidObj = validObj.conditions.find((x) => eval(x.condition));
    if (isValidObj) {
      errorObj[name] = isValidObj.error;
    } else {
      delete errorObj[name];
    }
    setErrorObj({ ...errorObj });
    return !isValidObj;
  }
  console.log(errorObj);
  // Image Change
  function imagechange(e) {
    let render = new FileReader();
    render.onload = () =>
      setobj({
        ...obj,
        image: render.result,
      });
    render.readAsDataURL(e.target.files[0]);
  }
  // Form Submit
  function userform(e) {
    e.preventDefault();
    let isValid = true;
    validJson.forEach((x) => {
      let result = CheckValidation(x.name);
      console.log(x.name, result);
      if (!result) {
        isValid = false;
      }
    });
    if (!isValid) {
      return;
    }
    // Update User
    if (editid != null) {
      let index = arr.findIndex((x) => x.id == editid);
      if (index != -1) {
        arr.splice(index, 1, { ...obj, id: editid });
      }
      setarr([...arr]);
      seteditid(null);
    } else {
      count++;
      setcount(count);
      obj.id = count;
      arr.push(obj);
      setarr([...arr]);
    }
    let newarr = [...arr];
    localStorage.setItem("arr", JSON.stringify(newarr));
    localStorage.setItem("count", JSON.stringify(count));
    setobj({ ...blankobj });
    setErrorObj({});
    imageRef.current.value = "";
    // Navigate UserTable
    navigate("/User/UserTable", {
      state: { arr: newarr },
    });
    // Success Message
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Your form has been submitted successfully!",
      showConfirmButton: false,
      timer: 1500,

      width: "320px",
      padding: "1rem",

      background: "#F0FDFA",
      color: "#166534",
      iconColor: "#16A34A",

      customClass: {
        popup: "!max-w-[90vw] !rounded-2xl",
        title: "!text-base sm:!text-xl",
      },
    });
  }
  // Edit Confirmation
  useEffect(() => {
    if (id) {
      Swal.fire({
        title: "Are you sure?",
        text: "Do you want to edit this data?",
        icon: "warning",
        iconColor: "#DC2626",

        width: "320px",
        padding: "1rem",

        showCancelButton: true,
        confirmButtonColor: "#2563EB",
        cancelButtonColor: "#64748B",
        confirmButtonText: "Yes, Edit it!",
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
          let oldarr = JSON.parse(localStorage.getItem("arr")) || [];
          let editobj = oldarr.find((x) => x.id == id);
          if (editobj) {
            setobj({
              ...editobj,
              batch: [...(editobj.batch || [])],
              skills: [...(editobj.skills || [])],
            });
            seteditid(editobj.id);
          } else {
            navigate("/User/UserTable");
          }
        } else {
          navigate("/User/UserTable");
        }
      });
    }
  }, [id]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-100 py-10 px-4 pt-18">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 p-6 sm:p-8 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold">
              User Registration
            </h2>
            <p className="text-pink-100 mt-2">
              Fill in your personal information
            </p>
          </div>
          <form id="userform" onSubmit={userform} className="p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={obj.name ?? ""}
                  onChange={inputchange}
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
                />
                <span className="text-red-600 text-[14px]">
                  {errorObj.name}
                </span>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={obj.age ?? ""}
                  onChange={inputchange}
                  placeholder="Enter your age"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
                />
                <span className="text-red-600 text-[14px]">{errorObj.age}</span>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={obj.email ?? ""}
                  onChange={inputchange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
                />
                <span className="text-red-600 text-[14px]">
                  {errorObj.email}
                </span>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={obj.password ?? ""}
                  onChange={inputchange}
                  placeholder="Enter password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
                />
                <span className="text-red-600 text-[14px]">
                  {errorObj.password}
                </span>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="Cpassword"
                  value={obj.Cpassword ?? ""}
                  onChange={inputchange}
                  placeholder="Confirm your password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                />
                <span className="text-red-600 text-sm">
                  {errorObj.Cpassword}
                </span>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  DOB Date
                </label>
                <input
                  type="date"
                  name="dob"
                  value={obj.dob ?? ""}
                  onChange={inputchange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                />
                <span className="text-red-600 text-sm">{errorObj.dob}</span>
              </div>
              <div className="lg:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Profile Image
                </label>
                <div className="border-2 border-dashed border-purple-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-5 hover:border-pink-400 transition">
                  {obj.image ? (
                    <img
                      src={obj.image}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover border-2 border-pink-300"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-100 to-blue-100 flex items-center justify-center text-purple-600 text-3xl">
                      +
                    </div>
                  )}
                  <input
                    type="file"
                    name="image"
                    ref={imageRef}
                    accept="image/*"
                    onChange={imagechange}
                    className="w-full text-sm text-gray-600 file:bg-pink-100 file:text-pink-700 file:font-semibold file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-3"
                  />
                </div>
                <span className="text-red-600 text-[14px]">
                  {errorObj.image}
                </span>
              </div>
              <div className="lg:col-span-3">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Gender
                </label>
                <div className="flex flex-wrap gap-5">
                  {["male", "female", "other"].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-2 cursor-pointer border border-gray-200 rounded-lg px-5 py-3 hover:bg-pink-50 transition"
                    >
                      <input
                        type="radio"
                        name="gender"
                        value={item}
                        checked={obj.gender == item}
                        onChange={inputchange}
                        className="accent-pink-600 w-4 h-4"
                      />
                      <span className="capitalize text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
                <span className="text-red-600 text-[14px]">
                  {errorObj.gender}
                </span>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Batch
                </label>
                <div className="space-y-3">
                  {["morning", "afternoon", "evening"].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 bg-gray-50 hover:bg-pink-50 p-3 rounded-lg cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        name="batch"
                        value={item}
                        checked={obj.batch?.includes(item) == true}
                        onChange={inputchange}
                        className="w-4 h-4 accent-pink-600"
                      />
                      <span className="capitalize text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
                <span className="text-red-600 text-[14px]">
                  {errorObj.batch}
                </span>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Skills
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["html", "css", "js", "tailwind"].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-2 bg-gray-50 hover:bg-blue-50 p-3 rounded-lg cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        name="skills"
                        value={item}
                        checked={obj.skills?.includes(item) == true}
                        onChange={inputchange}
                        className="w-4 h-4 accent-blue-600"
                      />
                      <span className="uppercase text-sm text-gray-700">
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
                <span className="text-red-600 text-[14px]">
                  {errorObj.skills}
                </span>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-purple-100">
              <button
                type="submit"
                className="w-full sm:w-auto bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 hover:from-pink-700 hover:via-purple-700 hover:to-blue-700 text-white font-semibold px-10 py-3 rounded-lg transition duration-300 shadow-md"
              >
                {editid != null ? "Update User" : "Submit Form"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
