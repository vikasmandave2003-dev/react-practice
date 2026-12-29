import React, { useEffect } from "react";
import { useCookies } from "react-cookie";
import { HSStaticMethods } from "preline/non-auto";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import "./App.css";

import Header from "./Pages/Header";
import Footer from "./Pages/Footer";
import Home from "./Pages/Home";
import Service from "./Pages/Service";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Gallery from "./Pages/Gallery";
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
import AllProducts from "./Pages/AllProducts";
import AllOrders from "./Pages/AllOrders";
import AllCustomers from "./Pages/AllCustomers";
import AllCategories from "./Pages/AllCategories";
import Cart from "./Pages/Cart";
import ScrollToTop from "./Pages/ScrollToTop";

function App() {
  useEffect(() => {
    HSStaticMethods.autoInit();
  }, []);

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
    <BrowserRouter>
      {user ? (
        <>
          <Header />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Navigate to="/Home" replace />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/Service" element={<Service />} />
            <Route path="/About" element={<About />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Gallery" element={<Gallery />} />

            <Route path="/Products" element={<Outlet />}>
              <Route index element={<Products />} />
              <Route path="MenFashion" element={<MensFashion />} />
              <Route path="WomenFashion" element={<WomenFashion />} />
            </Route>

            <Route path="/User" element={<Outlet />}>
              <Route index element={<User />} />
              <Route path=":id" element={<User />} />
              <Route path="UserTable" element={<UserTable />} />
              <Route path="Form" element={<Form />} />
              <Route path="Form/:id" element={<Form />} />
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
  );
}

export default App;
