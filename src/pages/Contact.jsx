import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
const Contact = () => {
  return (
    <>

      <Navbar />

      <section className="bg-[#FFF8F0] min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-[#4A3B35]">
              Contact Us
            </h1>

            <p className="text-[#7B6D67] mt-4 text-lg">
              We'd love to hear from you. Send us a message anytime!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Contact Information */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#F8D7DA]">

              <h2 className="text-3xl font-bold text-[#4A3B35] mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">

                <div className="flex items-center gap-4">
                  <div className="bg-[#FFBFA3] w-14 h-14 rounded-full flex items-center justify-center text-2xl">
                    📍
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#4A3B35]">
                      Address
                    </h3>

                    <p className="text-[#7B6D67]">
                      Karachi, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-[#FFBFA3] w-14 h-14 rounded-full flex items-center justify-center text-2xl">
                    📞
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#4A3B35]">
                      Phone
                    </h3>

                    <p className="text-[#7B6D67]">
                      +92 300 1234567
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-[#FFBFA3] w-14 h-14 rounded-full flex items-center justify-center text-2xl">
                    ✉️
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#4A3B35]">
                      Email
                    </h3>

                    <p className="text-[#7B6D67]">
                      support@bitebloom.com
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#F8D7DA]">

              <h2 className="text-3xl font-bold text-[#4A3B35] mb-8">
                Send Message
              </h2>

              <form className="space-y-5">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-4 rounded-xl border border-[#F8D7DA] outline-none focus:ring-2 focus:ring-[#FFBFA3]"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-4 rounded-xl border border-[#F8D7DA] outline-none focus:ring-2 focus:ring-[#FFBFA3]"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full p-4 rounded-xl border border-[#F8D7DA] outline-none focus:ring-2 focus:ring-[#FFBFA3]"
                />

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full p-4 rounded-xl border border-[#F8D7DA] outline-none focus:ring-2 focus:ring-[#FFBFA3]"
                ></textarea>

                <button
                  className="w-full bg-[#FFBFA3] hover:bg-[#FFA07A] text-white font-semibold py-4 rounded-xl transition"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
    