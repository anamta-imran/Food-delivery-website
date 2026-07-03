import React from "react";
import food from "../data/Food.js";
console.log("🚀 ~ food:", food)
const Card = (props) => {
  const {food} = props;
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-[#F8D7DA]">

      {/* Image */}
      <div className="relative">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-56 object-cover"
        />

        {/* Favorite */}
        <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow">
          ❤️
        </button>

        {/* Category */}
        <span className="absolute bottom-4 left-4 bg-[#A8C3A0] text-white text-xs px-3 py-1 rounded-full">
          {food?.category ?? "Category name"}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">

        {/* Name */}
        <h2 className="text-2xl font-bold text-[#4A3B35]">
          {food?.name}
        </h2>

        {/* Description */}
        <p className="text-[#7B6D67] text-sm mt-2 leading-6">
          {food?.description}
        </p>

        {/* Rating + Delivery */}
        <div className="flex justify-between mt-4 text-sm text-gray-500">
          <span>⭐ 4.8</span>
          <span>🕒 20-25 min</span>
        </div>

        {/* Price + Button */}
        <div className="flex justify-between items-center mt-6">

          <h3 className="text-2xl font-bold text-[#FF8A65]">
            ${food?.price}
          </h3>

          <button className="bg-[#FFBFA3] hover:bg-[#FFA07A] text-white px-5 py-2 rounded-full transition">
            Add 🛒
          </button>

        </div>

      </div>
    </div>
  );
};

export default Card;