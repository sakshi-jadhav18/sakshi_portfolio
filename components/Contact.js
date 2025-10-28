import React from "react";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import Image from 'next/image';

const ContactPage = () => {
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="pt-28 scroll-mt-24 min-h-screen bg-gray-900 flex flex-col items-center justify-center py-16 px-4 md:px-12 text-orange-400"
    >
      <div className="w-full max-w-3xl bg-gray-800 rounded-2xl shadow-lg p-8 md:flex md:space-x-6 items-center">
        {/* Contact Form */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-4">Get in Touch!</h2>
          <p className="mb-6 text-gray-300">
            I am here to meet your data needs and help you make data-driven decisions!
          </p>
          <form className="space-y-4">
            <div>
              <label className="block mb-1 text-sm">Name</label>
              <input
                type="text"
                className="w-full p-3 rounded-lg bg-gray-700 border border-orange-400 text-white focus:outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm">Email</label>
              <div className="flex items-center border border-orange-400 rounded-lg bg-gray-700 overflow-hidden">
                <div className="flex items-center justify-center px-3">
                  <Image
                    src="/logo.png"
                    alt="Logo"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                </div>
                <input
                  type="email"
                  className="flex-1 p-3 bg-gray-700 text-white focus:outline-none"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-sm">Phone (optional)</label>
              <input
                type="text"
                className="w-full p-3 rounded-lg bg-gray-700 border border-orange-400 text-white focus:outline-none"
                placeholder="Enter your phone"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm">Your Message / Requirements</label>
              <textarea
                rows="4"
                className="w-full p-3 rounded-lg bg-gray-700 border border-orange-400 text-white focus:outline-none"
                placeholder="Write your message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-orange-400 text-black font-semibold rounded-lg hover:bg-orange-500 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Profile Card */}
        <div className="flex-1 mt-10 md:mt-0 flex flex-col items-center text-center justify-center">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-orange-400 mb-4">
            <Image
              src="/1.jpg"
              alt="Sakshi Jadhav"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-xl font-bold">Sakshi Jadhav</h3>
          <p className="text-gray-400 text-sm">
            Building intelligent systems using Artificial Intelligence to drive data-powered solutions.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="flex flex-col md:flex-row mt-12 space-y-4 md:space-y-0 md:space-x-6 w-full max-w-3xl">
        <div className="flex-1 bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center space-y-2 hover:shadow-orange-400/50 transition">
          <FaPhone className="text-2xl" />
          <p className="font-semibold">Call Us</p>
          <p className="text-gray-300">+91 9920322357</p>
        </div>
        <div className="flex-1 bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center space-y-2 hover:shadow-orange-400/50 transition">
          <FaMapMarkerAlt className="text-2xl" />
          <p className="font-semibold">Location</p>
          <p className="text-gray-300">Satara, India</p>
        </div>
      </div>

      {/* Copyright */}
      <p className="mt-6 text-gray-400 text-sm">© 2025 Sakshi Jadhav. All rights reserved.</p>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-14 h-14 bg-orange-400 hover:bg-orange-500 rounded-full flex items-center justify-center text-black text-6xl transition shadow-lg"
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </section>
  );
};

export default ContactPage;
