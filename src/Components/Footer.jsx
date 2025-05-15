import React from "react";
import logo from "../assets/Subsbox.png";
import { Link } from "react-router";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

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
        <div className="flex justify-center gap-5 font-semibold text-primary">
          <Link to={"/termsandcondition"}>terms and conditions</Link>
          <Link to={"/policy"}>privacy policy</Link>
        </div>
        <div className="flex justify-center gap-3 pt-2">
          <a
            href="https://www.facebook.com/sanju.paul.58118774"
            target="_blank"
          >
            <FaFacebook size={30} color="#10B981" />
          </a>
          <a
            href="https://www.linkedin.com/in/purna-deb-paul-65735935b/"
            target="_blank"
          >
            <FaLinkedin size={30} color="#10B981" />
          </a>
          <a href="https://github.com/purnadebpaul64" target="_blank">
            <FaGithub size={30} color="#10B981" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
