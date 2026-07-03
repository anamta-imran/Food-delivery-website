import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const offers = [
  {
    id: 1,
    title: "20% OFF on Pizza",
    code: "PIZZA20",
    description: "Enjoy delicious pizzas with a 20% discount.",
    image: "/pizza2.jpg",
  },
  {
    id: 2,
    title: "Buy 1 Get 1 Burger",
    code: "BURGERBOGO",
    description: "Order one burger and get another absolutely free.",
    image: "/burger.jpg",
  },
  {
    id: 3,
    title: "Free Drink",
    code: "FREEDRINK",
    description: "Get a free cold drink on orders above $25.",
    image: "/shake1.jpg",
  },
  {
    id: 4,
    title: "30% OFF Desserts",
    code: "SWEET30",
    description: "Treat yourself with delicious desserts at 30% off.",
    image: "/cake.jpg",
  },
];

const Offers = () => {
  return (
    <>
      <Navbar />

      <section className="bg-[#FFF8F0] min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-[#4A3B35]">
              Special Offers
            </h1>

            <p className="text-[#7B6D67] mt-4 text-lg">
              Save more with our exclusive deals and discount coupons.
            </p>
          </div>

          {/* Offer Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#F8D7DA] hover:shadow-2xl transition"
              >
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">
                  <h2 className="text-2xl font-bold text-[#4A3B35]">
                    {offer.title}
                  </h2>

                  <p className="text-[#7B6D67] mt-3">
                    {offer.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">

                    <span className="bg-[#FFE8D6] text-[#FF7A59] font-semibold px-4 py-2 rounded-full">
                      {offer.code}
                    </span>

                    <button className="bg-[#FFBFA3] hover:bg-[#FFA07A] text-white px-5 py-2 rounded-full transition">
                      Claim Offer
                    </button>

                  </div>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Offers;