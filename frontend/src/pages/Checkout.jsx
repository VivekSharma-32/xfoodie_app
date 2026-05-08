import React from "react";
import Layout from "../layouts/Layout";
import { Link, useNavigate } from "react-router-dom";

const Checkout = () => {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="lg:px-8 px-5 py-10">
        <div className="max-w-360 mx-10">
          <h1 className="text-2xl font-semibold text-gray-900 mb-3">
            Checkout
          </h1>
          <div className="grid grid-cols-12 gap-6">
            {/* left container  */}
            <div className="lg:col-span-8 col-span-12">
              <div className="bg-gray-50 space-y-3 border-gray-50 border rounded-md px-5 py-5">
                <h2 className="text-lg text-gray-900 font-semibold border-b pb-2 mb-2 border-gray-300">
                  Billing Details
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label htmlFor="name" className="mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                      placeholder="Enter Name"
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
                      className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                      placeholder="Enter Email"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label htmlFor="address" className="mb-2">
                    Address
                  </label>
                  <textarea
                    name="address"
                    id="address"
                    className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                    placeholder="Address"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label htmlFor="city" className="mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      id="city"
                      className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                      placeholder="City"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="state" className="mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      id="state"
                      className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                      placeholder="State"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label htmlFor="zip" className="mb-2">
                      Zip
                    </label>
                    <input
                      type="text"
                      name="zip"
                      id="zip"
                      className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                      placeholder="Zip Code"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="country" className="mb-2">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      id="country"
                      className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                      placeholder="Country"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label htmlFor="mobile" className="mb-2">
                    Mobile
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    id="mobile"
                    className="border border-gray-300 px-3 py-2 rounded-md bg-white"
                    placeholder="Mobile Number"
                  />
                </div>
              </div>
            </div>
            {/* right container  */}
            <div className="lg:col-span-4 col-span-12">
              <div className="bg-gray-100 border rounded-md border-gray-100 px-5 py-3">
                <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
                  Order Summary
                </h2>

                <div className="flex justify-between border-b border-gray-300 py-3">
                  <div className="flex space-x-3">
                    <div>
                      <img
                        src="https://t3.ftcdn.net/jpg/16/29/72/22/240_F_1629722238_HPuUpjHfbFA248NqUuTCc4D2oozXQO5D.jpg"
                        alt="product-img"
                        className="w-20 rounded-md"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">Pineapple Cake</p>
                      <span className="text-sm text-gray-800">Qty: 1</span>
                    </div>
                  </div>
                  <div className="font-semibold">$100</div>
                </div>

                <div className="flex justify-between border-b border-gray-300 py-3">
                  <div className="flex space-x-3">
                    <div>
                      <img
                        src="https://t3.ftcdn.net/jpg/16/29/72/22/240_F_1629722238_HPuUpjHfbFA248NqUuTCc4D2oozXQO5D.jpg"
                        alt="product-img"
                        className="w-20 rounded-md"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">Pineapple Cake</p>
                      <span className="text-sm text-gray-800">Qty: 1</span>
                    </div>
                  </div>
                  <div className="font-semibold">$100</div>
                </div>

                <div className="space-y-2 mt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">
                      Subtotal
                    </span>
                    <span className="font-semibold text-gray-900">$200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">
                      Delivery
                    </span>
                    <span className="font-semibold text-gray-900">$10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900 text-lg">
                      Grand Total
                    </span>
                    <span className="font-semibold text-gray-900 text-lg">
                      $210
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold mt-5 mb-3">
                      Payment Method
                    </h2>

                    <div className="flex space-x-2">
                      <input type="radio" name="cod" id="cod" />
                      <label htmlFor="cod">COD</label>

                      <input type="radio" name="stripe" id="stripe" />
                      <label htmlFor="stripe">Stripe</label>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate("/checkout")}
                    className="bg-gray-900 text-white w-full text-center rounded hover:bg-orange-500 px-5 py-2 mt-3 capitalize cursor-pointer"
                  >
                    Place your order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
