import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
  
    <nav className="fixed top-0 left-0 w-full bg-[#FFF8F0] border-b border-[#F8D7DA] shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-[#4A3B35]">
          Bite<span className="text-[#FFBFA3]">Bloom</span>
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-[#4A3B35] font-medium">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/menu">Menu</Link>
          </li>

          <li>
            <Link to="/categories">Categories</Link>
          </li>

          <li>
           <Link to="/offers">Offers</Link>
          </li>

          <li>
           <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* Search + Cart */}
        <div className="hidden md:flex items-center gap-4">

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search food..."
              className="bg-white border border-[#F8D7DA] rounded-full py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-[#FFBFA3]"
            />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 absolute left-3 top-2.5 text-[#7B6D67]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.3-4.3m1.3-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Cart */}
          <button className="bg-[#A8C3A0] text-white px-5 py-2 rounded-full hover:bg-[#93B58A] transition">
            Cart 🛒
          </button>
        </div>

        {/* Mobile Menu */}
        <button className="md:hidden text-[#4A3B35]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

      </div>
    </nav>

    </>
  )
}

export default Navbar