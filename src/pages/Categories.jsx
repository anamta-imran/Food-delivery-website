import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  {
    id: 1,
    name: "Pizza",
    image: "./pizza2.jpg",
  },
  {
    id: 2,
    name: "Burger",
    image: "./burger.jpg",
  },
  {
    id: 3,
    name: "Pasta",
    image: "./pasta.jpg",
  },
  {
    id: 4,
    name: "Salad",
    image: "./salad.jpg",
  },
  {
    id: 5,
    name: "Dessert",
    image: "./ice.jpg",
  },
  {
    id: 6,
    name: "Drinks",
    image: "./shake1.jpg",
  },
];

const Categories = () => {
  return (
    <>
    <Navbar/>
    <section className="bg-[#FFF8F0] py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#4A3B35]">
            Browse Categories
          </h2>

          <p className="text-[#7B6D67] mt-3">
            Discover your favorite meals by category.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer p-5 text-center border border-[#F8D7DA]"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-24 h-24 object-cover mx-auto rounded-full"
              />

              <h3 className="mt-4 text-lg font-semibold text-[#4A3B35]">
                {category.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
    <Footer/>
    </>
  );
};

export default Categories;