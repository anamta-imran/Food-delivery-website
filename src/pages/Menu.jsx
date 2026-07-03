import React from "react";
import Card from "../components/Card";
import  foods from "../data/Food";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Menu = () => {
  return (
    <>
    <Navbar/>
    <div className="flex flex-wrap gap-5 mt-29 justify-center items-center ">
      {foods.map((food) => (
        <Card key={food.id} food={food} />
      ))}
      </div>
      <Footer/>
    </>
  );
};

export default Menu;
