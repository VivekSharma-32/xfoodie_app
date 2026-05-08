import React from "react";
import Layout from "../layouts/Layout";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="lg:px-8 px-5 py-10">
        <div className="max-w-360 mx-10">
          <h1 className="text-2xl font-semibold text-gray-900 mb-3">Cart</h1>
          <div className="grid grid-cols-12 gap-6">
            {/* left container  */}
            <div className="lg:col-span-8 col-span-12">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-2 py-3 text-left">Item</th>
                    <th className="px-2 py-3 text-left">Price</th>
                    <th className="px-2 py-3 text-left">Qty</th>
                    <th className="px-2 py-3 text-left">Total</th>
                    <th className="px-2 py-3 text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="px-2 py-3 text-left">
                      <div className="flex items-center">
                        <img
                          src="/assets/images/1771424960.jpg"
                          className="w-20 rounded-md me-2"
                          alt=""
                        />
                        <span>Burger</span>
                      </div>
                    </td>
                    <td className="px-2 py-3 text-left">$100</td>
                    <td className="px-2 py-3 text-left">
                      <select className="border border-gray-300 rounded px-3 py-3">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                      </select>
                    </td>
                    <td className="px-2 py-2 text-left">$100</td>
                    <td className="px-2 py-2 text-left">
                      <Link className="text-red-500">Remove</Link>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-2 py-3 text-left">
                      <div className="flex items-center">
                        <img
                          src="/assets/images/1771424960.jpg"
                          className="w-20 rounded-md me-2"
                          alt=""
                        />
                        <span>Burger</span>
                      </div>
                    </td>
                    <td className="px-2 py-3 text-left">$100</td>
                    <td className="px-2 py-3 text-left">
                      <select className="border border-gray-300 rounded px-3 py-3">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                      </select>
                    </td>
                    <td className="px-2 py-3 text-left">$100</td>
                    <td className="px-2 py-3 text-left">
                      <Link className="text-red-500">Remove</Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* right container  */}
            <div className="lg:col-span-4 col-span-12">
              <div className="bg-gray-100 border rounded-md border-gray-100 px-5 py-3">
                <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
                  Summary
                </h2>
                <div className="space-y-2 mt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">
                      Subtotal
                    </span>
                    <span className="font-semibold text-gray-900">$300</span>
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
                      $310
                    </span>
                  </div>
                  <button
                    onClick={() => navigate("/checkout")}
                    className="bg-gray-900 text-white w-full text-center rounded hover:bg-orange-500 px-5 py-2 mt-3 capitalize cursor-pointer"
                  >
                    Proceed to checkout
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

export default Cart;
