import React from "react";
import Layout from "../layouts/Layout";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <Layout>
      <div className="bg-gray-50 py-15 lg:px-8 px-5">
        <div className="shadow bg-white max-w-lg px-6 py-5 rounded-md mx-auto">
          <h1 className="text-xl text-gray-900 font-bold text-center">
            Register
          </h1>
          <form action="" className="space-y-3 mt-3">
            <div className="flex flex-col">
              <label htmlFor="name" className="mb-2">
                Name
              </label>
              <input
                type="name"
                name="name"
                id="name"
                className="border border-gray-300 px-3 py-2 rounded-md"
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                className="border border-gray-300 px-3 py-2 rounded-md"
                placeholder="Email"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="password" className="mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                className="border border-gray-300 px-3 py-2 rounded-md"
                placeholder="Password"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="confirm_password" className="mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                id="confirm_password"
                className="border border-gray-300 px-3 py-2 rounded-md"
                placeholder="Confirm Password"
              />
            </div>
            <div className="flex flex-col">
              <button className="bg-gray-900 text-white w-full text-center rounded hover:bg-orange-500 px-5 py-2 mt-3">
                Register
              </button>
            </div>

            <div className="flex items-center justify-center">
              <span>Already have an account?</span>
              <Link to="/login" className="font-semibold underline ms-1">
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Register;
