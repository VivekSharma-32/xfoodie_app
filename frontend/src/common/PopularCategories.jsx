import React from "react";
import { Link } from "react-router-dom";

const PopularCategories = ({ title = "Explore Categories" }) => {
  return (
    <div className="lg:px-8 px-5 py-10">
      <div className="max-w-360 mx-auto">
        <h2 className="text-gray-900 text-2xl font-semibold mb-2">{title}</h2>
        <p>
          Explore a world of flavors with our carefully curated menu. From
          traditional favorites to modern delights, every dish is crafted with
          passion and the finest ingredients.
        </p>

        <div className="overflow-x-hidden">
          <div className="flex gap-6 mt-5 py-5">
            <Link className="flex flex-col justify-center items-center space-y-3">
              <div className="w-24 aspect-square rounded-full overflow-hidden">
                <img
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-300"
                  src="/assets/images/1771592080.webp"
                  alt=""
                />
              </div>
              <div>Pasta</div>
            </Link>

            <Link className="flex flex-col justify-center items-center space-y-3">
              <div className="w-24 aspect-square rounded-full overflow-hidden">
                <img
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-300"
                  src="/assets/images/1771592080.webp"
                  alt=""
                />
              </div>
              <div>Pasta</div>
            </Link>
            <Link className="flex flex-col justify-center items-center space-y-3">
              <div className="w-24 aspect-square rounded-full overflow-hidden">
                <img
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-300"
                  src="/assets/images/1771592080.webp"
                  alt=""
                />
              </div>
              <div>Pasta</div>
            </Link>
            <Link className="flex flex-col justify-center items-center space-y-3">
              <div className="w-24 aspect-square rounded-full overflow-hidden">
                <img
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-300"
                  src="/assets/images/1771592080.webp"
                  alt=""
                />
              </div>
              <div>Pasta</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularCategories;
