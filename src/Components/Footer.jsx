import React from "react";
import logo from "../assets/Subsbox.png";
import { Link } from "react-router";
import { FaFacebook, FaInstagramSquare, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-gradient-to-t from-secondary to-white py-8 lg:py-15">
      <div className="w-11/12 mx-auto flex flex-col lg:items-center gap-2">
        <img className="w-3/6 lg:w-2/6" src={logo} alt="" />
        <p>
          Choose your box, subscribe with ease, and enjoy curated surprises
          every delivery.
        </p>
        <div className="p-1 border-b-[1px] w-full"></div>
        <div className="flex gap-5 font-semibold text-primary">
          <Link>terms and conditions</Link>
          <Link>privacy policy</Link>
        </div>
        <div className="flex gap-3 pt-2">
          <FaFacebook size={25} />
          <FaInstagramSquare size={25} />
          <FaYoutube size={25} />
        </div>
      </div>
    </div>
  );
};

export default Footer;
