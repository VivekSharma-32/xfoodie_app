import React from "react";
import { LuShoppingCart } from "react-icons/lu";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="shadow-md lg:px-8 px-5">
      <div className="max-w-360 mx-auto flex justify-between items-center py-5">
        <Link
          to={"/"}
          className="text-3xl text-gray-900 font-semibold"
          to={"/"}
        >
          <span className="text-orange-500">X</span>FOODIE
        </Link>

        <nav className="space-x-5 text-gray-700 font-medium hidden lg:flex">
          <Link to={"/"} className="hover:text-orange-500">
            Home
          </Link>
          <Link to={"/menu"} className="hover:text-orange-500">
            Menu
          </Link>
          <Link to={"/about-us"} className="hover:text-orange-500">
            About Us
          </Link>
          <Link to={"/contact-us"} className="hover:text-orange-500">
            Contact Us
          </Link>
        </nav>
        <div className="flex space-x-5 items-center">
          <Link to={"/cart"} className="relative">
            <span className="absolute w-5 h-5 rounded-full flex justify-center items-center -right-3 -top-4 text-sm text-white bg-red-500">
              0
            </span>
            <LuShoppingCart />
          </Link>
          <Link
            to={"/login"}
            className="bg-orange-500 text-sm transition-all duration-200 rounded-md px-5 py-2 text-white"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
