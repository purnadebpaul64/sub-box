import React from "react";
import logo from "../assets/Subsbox.png";
import { Link } from "react-router";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-gradient-to-t from-secondary to-white py-8 lg:py-15">
      <div className="w-11/12 mx-auto flex flex-col md:items-center gap-2">
        <Link to={"/"}>
          <img className="mx-auto w-3/6 md:w-3/6" src={logo} alt="" />
        </Link>
        <p>
          Choose your box, subscribe with ease, and enjoy curated surprises
          every delivery.
        </p>
        <div className="py-2 border-b-[1px] w-full"></div>
        <div className="flex gap-5 font-semibold text-primary">
          <Link>terms and conditions</Link>
          <Link>privacy policy</Link>
        </div>
        <div className="flex gap-3 pt-2">
          <FaFacebook size={30} color="#10B981" />
          <FaInstagram size={30} color="#10B981" />
          <FaYoutube size={30} color="#10B981" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
