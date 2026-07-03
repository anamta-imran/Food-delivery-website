import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";
import foods from "../data/Food.js";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {foods.map((food) => (
    <Card key={food.id} food={food} />
  ))}
</div>
      

      <Footer />
    </>
  );
};

export default Home;