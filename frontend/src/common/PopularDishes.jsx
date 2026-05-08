import React from "react";
import { BsCartPlus } from "react-icons/bs";
import { FaStar } from "react-icons/fa";

const PopularDishes = ({ title = "Dishes" }) => {
  return (
    <div className="lg:px-8 px-5 pb-10">
      <div className="max-w-360 mx-auto">
        <h2 className="text-gray-900 text-2xl font-semibold mb-2">{title}</h2>
        <p>
          Explore a world of flavors with our carefully curated menu. From
          traditional favorites to modern delights, every dish is crafted with
          passion and the finest ingredients.
        </p>
        <div className="grid lg:grid-cols-4 grid-cols-2 gap-6 mt-6">
          <div className="shadow-lg rounded-xl">
            <div className="overflow-hidden rounded-t-xl">
              <img
                src="/assets/images/1771591114.jpg"
                alt=""
                className="h-50 w-full object-cover hover:scale-110 transition-all duration-300"
              />
            </div>
            <div className="px-4">
              <h2 className="text-lg font-medium">Red Velvet Cake</h2>
              <p className="text-gray-700 text-sm">Excellent in taste</p>
            </div>
            <div className="flex justify-between px-4 py-3">
              <span className="text-orange-500 text-lg font-medium">$10</span>
              <span className="flex items-center gap-1">
                <FaStar
                  className="
                text-yellow-400"
                />
                (0)
              </span>
            </div>
            <div className="px-4 pb-4">
              <button className="border cursor-pointer border-orange-500 text-orange-500 hover:bg-orange-600 hover:text-white font-semibold text-sm py-2 px-8 rounded-lg transition-all duration-300 w-full gap-2 flex items-center justify-center">
                <BsCartPlus /> Add To Cart
              </button>
            </div>
          </div>
          <div className="shadow-lg rounded-xl">
            <div className="overflow-hidden rounded-t-xl">
              <img
                src="/assets/images/1771424960.jpg"
                alt=""
                className="h-50 w-full object-cover hover:scale-110 transition-all duration-300"
              />
            </div>
            <div className="px-4">
              <h2 className="text-lg font-medium">Burger</h2>
              <p className="text-gray-700 text-sm">Excellent in taste</p>
            </div>
            <div className="flex justify-between px-4 py-3">
              <span className="text-orange-500 text-lg font-medium">$10</span>
              <span className="flex items-center gap-1">
                <FaStar
                  className="
                text-yellow-400"
                />
                (0)
              </span>
            </div>
            <div className="px-4 pb-4">
              <button className="border cursor-pointer border-orange-500 text-orange-500 hover:bg-orange-600 hover:text-white font-semibold text-sm py-2 px-8 rounded-lg transition-all duration-300 w-full gap-2 flex items-center justify-center">
                <BsCartPlus /> Add To Cart
              </button>
            </div>
          </div>
          <div className="shadow-lg rounded-xl">
            <div className="overflow-hidden rounded-t-xl">
              <img
                src="/assets/images/1771591213.jpg"
                alt=""
                className="h-50 w-full object-cover hover:scale-110 transition-all duration-300"
              />
            </div>
            <div className="px-4">
              <h2 className="text-lg font-medium">Noodles</h2>
              <p className="text-gray-700 text-sm">Excellent in taste</p>
            </div>
            <div className="flex justify-between px-4 py-3">
              <span className="text-orange-500 text-lg font-medium">$10</span>
              <span className="flex items-center gap-1">
                <FaStar
                  className="
                text-yellow-400"
                />
                (0)
              </span>
            </div>
            <div className="px-4 pb-4">
              <button className="border cursor-pointer border-orange-500 text-orange-500 hover:bg-orange-600 hover:text-white font-semibold text-sm py-2 px-8 rounded-lg transition-all duration-300 w-full gap-2 flex items-center justify-center">
                <BsCartPlus /> Add To Cart
              </button>
            </div>
          </div>
          <div className="shadow-lg rounded-xl">
            <div className="overflow-hidden rounded-t-xl">
              <img
                src="/assets/images/1771592080.webp"
                alt=""
                className="h-50 w-full object-cover hover:scale-110 transition-all duration-300"
              />
            </div>
            <div className="px-4">
              <h2 className="text-lg font-medium">Pasta</h2>
              <p className="text-gray-700 text-sm">Excellent in taste</p>
            </div>
            <div className="flex justify-between px-4 py-3">
              <span className="text-orange-500 text-lg font-medium">$10</span>
              <span className="flex items-center gap-1">
                <FaStar
                  className="
                text-yellow-400"
                />
                (0)
              </span>
            </div>
            <div className="px-4 pb-4">
              <button className="border cursor-pointer border-orange-500 text-orange-500 hover:bg-orange-600 hover:text-white font-semibold text-sm py-2 px-8 rounded-lg transition-all duration-300 w-full gap-2 flex items-center justify-center">
                <BsCartPlus /> Add To Cart
              </button>
            </div>
          </div>
          <div className="shadow-lg rounded-xl">
            <div className="overflow-hidden rounded-t-xl">
              <img
                src="/assets/images/1771592556.jpg"
                alt=""
                className="h-50 w-full object-cover hover:scale-110 transition-all duration-300"
              />
            </div>
            <div className="px-4">
              <h2 className="text-lg font-medium">Pizza</h2>
              <p className="text-gray-700 text-sm">Excellent in taste</p>
            </div>
            <div className="flex justify-between px-4 py-3">
              <span className="text-orange-500 text-lg font-medium">$10</span>
              <span className="flex items-center gap-1">
                <FaStar
                  className="
                text-yellow-400"
                />
                (0)
              </span>
            </div>
            <div className="px-4 pb-4">
              <button className="border cursor-pointer border-orange-500 text-orange-500 hover:bg-orange-600 hover:text-white font-semibold text-sm py-2 px-8 rounded-lg transition-all duration-300 w-full gap-2 flex items-center justify-center">
                <BsCartPlus /> Add To Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularDishes;
