import React from "react";
import Slider from "./Slider";

const HeroSection = () => {
  return (
    <div className=" lg:text-center space-y-4 p-4 lg:py-8 lg:px-10 border-[1px] border-primary rounded-2xl bg-gradient-to-t from-secondary to-white my-5">
      <h1 className="text-2xl lg:text-5xl font-bold text-primary lg:w-10/12 lg:leading-15 mx-auto">
        Personalized Subscription Boxes Delivered to Your Door
      </h1>
      <p>
        From smart gadgets to snacks and kids' learning kits — explore boxes
        tailored to your lifestyle.
      </p>
      <button className="btn rounded-full bg-primary text-base-100 font-semibold">
        Explore The Boxes
      </button>
      <div>
        <Slider></Slider>
      </div>
    </div>
  );
};

export default HeroSection;
