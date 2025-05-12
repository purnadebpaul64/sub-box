import React from "react";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";

const HomePage = () => {
  return (
    <div className="w-11/12 mx-auto">
      <Navbar></Navbar>
      <HeroSection></HeroSection>
    </div>
  );
};

export default HomePage;
