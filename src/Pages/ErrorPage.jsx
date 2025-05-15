import React from "react";
import { Link } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Helmet } from "react-helmet-async";

const ErrorPage = () => {
  return (
    <div>
      <Helmet>
        <title>404</title>
      </Helmet>
      <div className="w-11/12 mx-auto">
        <Navbar></Navbar>
        <div className="py-10 flex justify-center items-center">
          <div className="text-center space-y-4">
            <h1 className="text-9xl font-bold text-accent">404</h1>
            <h2 className="text-4xl font-semibold">Page Not Found</h2>
            <p>Oops! We couldn’t find the page you’re looking for.</p>
            <Link to={"/"} className="btn btn-primary">
              Go Back Home
            </Link>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default ErrorPage;
