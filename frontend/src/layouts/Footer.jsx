import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="lg:px-8 px-5 bg-slate-900">
        <div>
          <div className="max-w-360 mx-auto grid lg:grid-cols-4 grid-cols-1 py-10">
            {/* Logo and text */}
            <div className="mb-5">
              <Link className="text-3xl text-white font-semibold" to={"/"}>
                <span className="text-orange-500">X</span>FOODIE
              </Link>
              <p className="text-gray-300 mt-3">
                Explore a world of flavors with our carefully curated menu.
              </p>
            </div>

            {/* Categories  */}
            <div className="mb-5">
              <h2 className="text-white text-xl font-semibold mb-3">
                Popular Categories
              </h2>
              <div className="space-y-3 text-gray-300 flex flex-col">
                <Link className="hover:text-orange-500">Cake</Link>
                <Link className="hover:text-orange-500">Noodles </Link>
                <Link className="hover:text-orange-500">Burger</Link>
                <Link className="hover:text-orange-500">Pasta</Link>
              </div>
            </div>

            {/* Important Links  */}
            <div className="mb-5">
              <h2 className="text-white text-xl font-semibold mb-3">
                Important Links
              </h2>
              <div className="space-y-3 text-gray-300 flex flex-col">
                <Link className="hover:text-orange-500">Login</Link>
                <Link className="hover:text-orange-500">Register </Link>
                <Link className="hover:text-orange-500">My Orders</Link>
              </div>
            </div>

            {/* Contact Information  */}
            <div className="mb-5">
              <h2 className="text-white text-xl font-semibold mb-3">
                Reach To Us
              </h2>
              <div className="space-y-3 text-gray-300 flex flex-col">
                <a href="tel:+9198XXXXXX99" className="hover:text-orange-500">
                  98XXXXXX99
                </a>
                <a
                  href="mailto:dummy@gmail.com"
                  className="hover:text-orange-500"
                >
                  dummy@gmail.com
                </a>
                <address className="hover:text-orange-500 not-italic">
                  12 Dummy Address, India
                </address>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="bg-slate-800 text-center text-white py-8">
        <p>Copyright 2026 &copy; XFOODIE - All Rights Reserved.</p>
      </div>
    </>
  );
};

export default Footer;
