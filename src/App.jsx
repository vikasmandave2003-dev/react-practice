import { useCookies } from "react-cookie";
import React, { useEffect, use } from "react";
import { HSStaticMethods } from "preline/non-auto";
import ClassComp from "./Components/ClassComp";
import FunctionComp from "./Components/FunctionComp";
import StateMethod from "./Components/StateMethod";
import FunctionCss from "./Components/FunctionCss";
import PropsFunctionComp from "./Components/PropsFunctionComp";
import PropsClassCompFunction from "./Components/PropsClassCompFunction";
import ClassCompCrud from "./Components/ClassCompCrud";
import "./App.css";
// import './index.css'
import { createContext, useState } from "react";
import CrudExample from "./Components/CrudExample";
import FunctionCompPhase from "./Components/FunctionCompPhase";
import ValidationCrud from "./Components/ValidationCrud";
import DiagonalCarouselDemo from "./Components/DiagonalCarouselDemo";
import CylinderCarouselDemo from "./Components/CylinderCarouselDemo";
import LiquidOcean from "./Components/LiquidOcean";
import ClassCompPhase from "./Components/ClassCompPhase";
import ContextFunctionComp1 from "./Components/ContextFunctionComp1";
import {
  UserContext,
  CustomerContext,
  StudentContext,
} from "./ContextHooks/UserContext";
import ApiCrudFunctionComp from "./Components/ApiCrudFunctionComp";
import PareantCallback from "./Components/PareantCallback";
import PureClassCompo from "./Components/PureClassCompo";
import GoRestApi from "./Components/GoRestApi";
import FormDataComp from "./Components/FormDataComp";
import FetchApiCrud from "./Components/FetchApiCrud";
import FormDataClassComp from "./Components/FormDataClassComp";
// import { useFilter } from "./Components/CustomHook";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Header from "./Pages/Header";
import Home from "./Pages/Home";
import Service from "./Pages/Service";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Gallery from "./Pages/Gallery";
import Error from "./Pages/Error";
import Footer from "./Pages/Footer";
import MensFashion from "./Pages/MenFashion";
import Products from "./Pages/Products";
import WomenFashion from "./Pages/WomenFashion";
import Form from "./Pages/Form";
import UserTable from "./Pages/UserTable";
import User from "./Pages/User";
import Dashboard from "./Pages/Dashboard";
import Setting from "./Pages/Setting";
import SalesOverview from "./Pages/SalesOverview";
import Payment from "./Pages/Payment";
import Reports from "./Pages/Reports";
import Login from "./Pages/Login";
import ReducerCompo from "./Components/ReducerCompo";
import ReducerCrud from "./Components/ReducerCrud";
import ReducerApi from "./Components/ReducerApi";
import AllProducts from "./Pages/AllProducts";
import AllOrders from "./Pages/AllOrders";
import AllCustomers from "./Pages/AllCustomers";
import AllCategories from "./Pages/AllCategories";
import Cart from "./Pages/Cart";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: (
//       <>
//         <Header />
//         <Outlet />
//         <Footer />
//       </>
//     ),
//     children: [
//       {
//         index: true,
//         element: <Navigate to="/Home" replace />
//       },
//       {
//         path: "Home",
//         Component: Home
//       },
//       {
//         path: "Service",
//         Component: Service
//       },
//       {
//         path: "About",
//         Component: About
//       },
//       {
//         path: "Gallery",
//         Component: Gallery
//       },
//       {
//         path: "Contact",
//         Component: Contact
//       }
//     ]
//   }
// ]);

// export const UserContext = createContext()
// export const CustomerContext = createContext()
// export const StudentContext = createContext()
function App() {
  useEffect(() => {
    HSStaticMethods.autoInit();
  }, []);
  {
    /* parent to child data send */
  }
  let name1 = "vikas";
  let obj1 = { name: "oscar", age: 22, city: "surat" };
  let arr1 = [10, 20, 30];

  let name2 = "vijay";
  let obj2 = { name: "sunil", age: 25, city: "mumbai" };
  let arr2 = [50, 60, 70];

  {
    /* child to parent data send function comp*/
  }
  let [data, setdata] = useState("");
  function getdata(data) {
    setdata(data);
  }

  {
    /* child to parent data send class comp*/
  }
  let [show, showdata] = useState("");
  function getshow(show) {
    showdata(show);
  }

  let [color, setcolor] = useState("blue");
  function getcolor(color) {
    setcolor(color);
  }

  const username = {
    name: "vikas",
    age: 21,
    city: "surat",
  };

  const customerdata = {
    modal: "vivo",
    number: 23,
    country: "india",
  };

  const studentdata = {
    name1: "vijay",
    age1: 20,
    email1: "sasdsdd",
    name2: "vishal",
    age2: 22,
    email2: "sdsddfd",
  };
  // const filter = [
  //   { name: "Vikas", age: 22, city: "Surat" },
  //   { name: "Rahul", age: 25, city: "Mumbai" },
  //   { name: "Amit", age: 23, city: "Delhi" }
  // ];
  // let filter1 = useFilter(filter);
  const [cookies, , removeCookie] = useCookies(["name", "expiresAt"]);
  const user = Boolean(cookies.name);
  useEffect(() => {
    if (!cookies.name) return;
    if (!cookies.expiresAt) {
      removeCookie("name", { path: "/" });
      return;
    }
    const remainingTime = Number(cookies.expiresAt) - Date.now();
    if (remainingTime <= 0) {
      removeCookie("name", { path: "/" });
      removeCookie("expiresAt", { path: "/" });
      return;
    }
    const timer = setTimeout(() => {
      removeCookie("name", { path: "/" });
      removeCookie("expiresAt", { path: "/" });
    }, remainingTime);
    return () => clearTimeout(timer);
  }, [cookies.name, cookies.expiresAt, removeCookie]);

  return (
    <>
      {/* <ClassCompCrud /> */}
      {/* <ClassComp /> */}
      {/* <FunctionComp /> */}
      {/* <StateMethod /> */}
      {/* <FunctionCss /> */}

      {/* parent to child data send */}
      {/* <PropsFunctionComp user={name1} object={obj1} array={arr1} setdata={getdata} setcolor={getcolor} /> */}
      {/* <PropsClassCompFunction user={name2} object={obj2} array={arr2} showdata={getshow} /> */}

      {/* <h3 style={{ color: color }}>React Dynamic color :</h3> */}

      {/* <h2>Show data function comp: {data}</h2> */}
      {/* <h2>Show data class comp: {show}</h2> */}
      {/* <CrudExample /> */}
      {/* <div className="min-h-screen bg-[#ececec]">
        <DiagonalCarouselDemo />
      </div> */}
      {/* <CylinderCarouselDemo /> */}
      {/* <div className="w-full min-h-screen bg-black">
        <div className="w-full h-screen">
          <LiquidOcean className="w-full h-full" backgroundColor={0x000000} accentColor={0xF00589}
            fov={20} rotationSpeed={0.001} showGrid={true} showBoats={true} boatCount={5} boatSpread={5}
            oceanSize={25} oceanFragments={25} waveAmplitude={0.2} waveSpeed={0.05} showWireframe={true} oceanOpacity={0.85}
          />
        </div>
      </div> */}
      {/* <ClassCompPhase /> */}
      {/* <FunctionCompPhase /> */}
      {/* <ValidationCrud/> */}

      {/* <UserContext.Provider value={username}>
        <CustomerContext.Provider value={customerdata}>
          <StudentContext.Provider value={studentdata}>
            <ContextFunctionComp1 />
          </StudentContext.Provider>
        </CustomerContext.Provider>
      </UserContext.Provider> */}

      {/* <ApiCrudFunctionComp /> */}

      {/* <PareantCallback /> */}
      {/* <PureClassCompo /> */}
      {/* <GoRestApi /> */}
      {/* <FormDataComp /> */}
      {/* <FetchApiCrud /> */}
      {/* <FormDataClassComp /> */}

      {/* {filter1.map((x, index) => (
        <h2 key={index}>
          {x.city} - {x.name}
        </h2>
      ))} */}

      {/* <ReducerCompo /> */}
      {/* <ReducerCrud /> */}
      {/* <ReducerApi /> */}

      <BrowserRouter>
        {user ? (
          <>
            <Header />
            <Routes>
              <Route path="/" element={<Navigate to="/Home" replace />} />
              <Route path="/Home" element={<Home />} />
              <Route path="/Service" element={<Service />} />
              <Route path="/About" element={<About />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/Gallery" element={<Gallery />} />
              <Route path="/Products" element={<Outlet />}>
                <Route path="" element={<Products />} />
                <Route path="MenFashion" element={<MensFashion />} />
                <Route path="WomenFashion" element={<WomenFashion />} />
              </Route>
              <Route path="/User" element={<Outlet />}>
                <Route path="" element={<User />}>
                  <Route path=":id" element={<User />} />
                </Route>
                <Route path="UserTable" element={<UserTable />} />
                <Route path="Form" element={<Form />}>
                  <Route path=":id" element={<Form />} />
                </Route>
              </Route>
              <Route path="/Dashboard" element={<Dashboard />} />
              <Route path="/AllProducts" element={<AllProducts />} />
              <Route path="/AllOrders" element={<AllOrders />} />
              <Route path="/AllCustomers" element={<AllCustomers />} />
              <Route path="/AllCategories" element={<AllCategories />} />
              <Route path="/SalesOverview" element={<SalesOverview />} />
              <Route path="/Reports" element={<Reports />} />
              <Route path="/Payment" element={<Payment />} />
              <Route path="/Setting" element={<Setting />} />
              <Route path="/Cart" element={<Cart />} />
              <Route path="*" element={<Navigate to="/Home" replace />} />
              <Route path="*" element={<Error />} />
            </Routes>
            <Footer />
          </>
        ) : (
          <Routes>
            <Route path="/" element={<Navigate to="/Login" replace />} />
            <Route path="/Login" element={<Login />} />
            <Route path="*" element={<Navigate to="/Login" replace />} />
          </Routes>
        )}
      </BrowserRouter>

      {/* <RouterProvider router={router} /> */}
    </>
  );
}
export default App;
