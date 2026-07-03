import React from 'react'

const Hero = () => {
  return (
    <>
 
    <section className="bg-[#FFF8F0] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

        {/* Left Side */}
        <div>
          <span className="inline-block bg-[#F8D7DA] text-[#4A3B35] px-4 py-2 rounded-full font-medium">
            🍔 Fast Delivery in Your City
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold text-[#4A3B35] mt-6 leading-tight">
            Delicious Food
            <br />
            Delivered To
            <span className="text-[#FF9E80]"> Your Door</span>
          </h1>

          <p className="text-[#7B6D67] text-lg mt-6 leading-8">
            Enjoy freshly prepared meals from your favorite restaurants.
            Fast delivery, amazing taste, and unforgettable moments—all in
            one place.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-[#FFBFA3] hover:bg-[#FFA07A] text-white px-7 py-3 rounded-full font-semibold transition">
              Order Now
            </button>

            <button className="border-2 border-[#A8C3A0] text-[#4A3B35] hover:bg-[#A8C3A0] hover:text-white px-7 py-3 rounded-full font-semibold transition">
              View Menu
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-10">
            <div>
              <h2 className="text-3xl font-bold text-[#4A3B35]">500+</h2>
              <p className="text-[#7B6D67]">Food Items</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#4A3B35]">30k+</h2>
              <p className="text-[#7B6D67]">Happy Customers</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#4A3B35]">25 min</h2>
              <p className="text-[#7B6D67]">Fast Delivery</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src="./logo.png"
            alt="Food"
            className="w-550px drop-shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

      </div>
    </section>

    </>
  )
}

export default Hero