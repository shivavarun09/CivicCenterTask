import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import UserReviewSwipper from "./Components/UserReviewSwipper";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import RegisterAndLogin from "./pages/RegisterAndLogin";
import Footer from "./Components/Footer";
import HomePage from "./Components/LandingPage"
const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<RegisterAndLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer/>
    </>
  );
};

export default App;
