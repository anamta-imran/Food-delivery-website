import React from 'react'

const Footer = () => {
  return (
    <>
   
    <footer className="bg-[#FFF8F0] border-t border-[#F8D7DA] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-[#4A3B35]">
              Bite<span className="text-[#FF9E80]">Bloom</span>
            </h2>

            <p className="text-[#7B6D67] mt-4 leading-7">
              Fresh food delivered fast to your doorstep. Enjoy delicious meals
              made with love every day.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-[#4A3B35] mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-[#7B6D67]">
              <li>
                <a href="#" className="hover:text-[#FF9E80]">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#FF9E80]">
                  Our Team
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#FF9E80]">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-[#4A3B35] mb-4">
              Support
            </h3>

            <ul className="space-y-3 text-[#7B6D67]">
              <li>
                <a href="#" className="hover:text-[#FF9E80]">
                  Contact
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#FF9E80]">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#FF9E80]">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold text-[#4A3B35] mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4 text-2xl">
              <a href="#" className="hover:scale-110 duration-300">
                📘
              </a>

              <a href="#" className="hover:scale-110 duration-300">
                📷
              </a>

              <a href="#" className="hover:scale-110 duration-300">
                🐦
              </a>

              <a href="#" className="hover:scale-110 duration-300">
                ▶️
              </a>
            </div>
          </div>

        </div>

        <hr className="my-8 border-[#F8D7DA]" />

        <div className="flex flex-col md:flex-row justify-between items-center text-[#7B6D67] text-sm">

          <p>© 2026 BiteBloom. All Rights Reserved.</p>

          <p className="mt-3 md:mt-0">
            Made with ❤️ for food lovers.
          </p>

        </div>

      </div>
    </footer>
  
    </>
  )
}

export default Footer