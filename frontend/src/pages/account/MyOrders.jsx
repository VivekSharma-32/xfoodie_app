import React from "react";
import Layout from "../../layouts/Layout";

const MyOrders = () => {
  return (
    <Layout>
      <div className="lg:px-8 px-5 py-10">
        <div className="max-w-360 mx-10">
          <h1 className="text-2xl font-semibold text-gray-900 mb-3">
            My Orders
          </h1>
          <div className="bg-gray-50 border-gray-50 border rounded-md px-5 py-5 overflow-auto ">
            <div className="grid grid-cols-12 min-w-225">
              <div className="col-span-2">
                <div className="flex flex-col space-y-2">
                  <h2 className="font-semibold text-black text-sm">#1238ABD</h2>
                  <span className="text-gray-500 font-medium text-sm">
                    12 Apr 2026
                  </span>
                </div>
              </div>
              <div className="col-span-3">
                <div className="flex flex-col space-y-1 mb-2">
                  <h2 className="text-black text-sm">Chocolate Cake</h2>
                  <span className="text-gray-500 text-sm">
                    Qty: <span className="text-gray-900">2</span> Total:{" "}
                    <span className="text-gray-900">$20</span>
                  </span>
                </div>
                <div className="flex flex-col space-y-1 mb-2">
                  <h2 className="text-black text-sm">Chocolate Cake</h2>
                  <span className="text-gray-500 text-sm">
                    Qty: <span className="text-gray-900">2</span> Total:{" "}
                    <span className="text-gray-900">$20</span>
                  </span>
                </div>
              </div>
              <div className="col-span-4 space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal</span>
                  <span>$40</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Delivery</span>
                  <span>$5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-900 font-semibold">
                    Grand Total
                  </span>
                  <span className="text-orange-600 font-semibold">$45</span>
                </div>
              </div>
              <div className="col-span-3">
                <div className="flex flex-col items-end space-y-2">
                  <span className="bg-red-100 rounded w-50 text-center text-red-700 text-xs py-1">
                    Pending
                  </span>
                  <button className="bg-orange-500 rounded w-50 text-center text-white text-xs py-1 cursor-pointer">
                    Re Order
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

export default MyOrders;
