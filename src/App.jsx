import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./landingPage/Navbar";
import Footer from "./landingPage/Footer";
import NotFoundPage from "./landingPage/NotFoundpage";

import HomePage from "./landingPage/home/HomePage";
import AboutPage from "./landingPage/about/AboutPage";
import PricingPage from "./landingPage/pricing/PricingPage";
import ProductPage from "./landingPage/products/ProductPage";
import SupportPage from "./landingPage/support/SupportPage";
import SignupPage from "./landingPage/signup/SignupPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
