"use client"; 

import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Image from 'next/image';


export default function Portfolio() {
  // Roles you want to rotate
  const roles = ["Frontend Developer", "Coder", "Data Analyst", "Python Developer", "AI Engineer"];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2000); // changes every 2 seconds
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    // 🔹 Added section with id="about"
    <section id="about" className="min-h-screen pt-28 scroll-mt-24 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-800 text-white">
      <div className="flex flex-col md:flex-row items-start gap-12 max-w-6xl px-6">
        
        {/* Left Content */}
        <div className="flex flex-col gap-6">
          
          {/* Text Section */}
          <div className="space-y-2">
            <div className="font-bold text-3xl sm:text-3xl md:text-3xl leading-tight">
              Hello, I am
            </div>
            <div className="font-bold text-5xl sm:text-5xl md:text-5xl -mt-1 leading-tight">
              Sakshi Jadhav
            </div>
            <div className="text-2xl sm:text-2xl md:text-3xl font-medium tracking-wide mt-1">
              I am a{" "}
              <span className="text-orange-400 transition-all duration-500">
                {roles[currentRole]}
              </span>
            </div>
            <p className="mt-3 text-base sm:text-lg md:text-lg leading-relaxed text-gray-300 max-w-md">
              Passionate about AI and data, I combine my analytical skills with Frontend development to create interactive and responsive web applications. I enjoy turning complex data into engaging digital experiences.
            </p>
          </div>

          {/* Buttons Section */}
          <div className="flex gap-4 mt-4">
            {/* Download CV Button */}
            <a
              href="/Sakshi_Jadhav.pdf"
              download
              className="border-2 border-orange-400 text-orange-400 px-6 py-2 rounded-full hover:bg-orange-400 hover:text-black transition w-fit"
            >
              Download CV
            </a>

            {/* View CV Button */}
            <a
              href="/Sakshi_Jadhav.pdf"
              target="_blank"
              rel="noreferrer"
              className="border-2 border-orange-400 text-orange-400 px-6 py-2 rounded-full hover:bg-orange-400 hover:text-black transition w-fit"
            >
              View CV
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 text-orange-400 text-2xl mt-4">
            <a
              href="https://github.com/sakshi-jadhav18"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/sakshi-jadhav-9b67a6316"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:sakshijadhav16052005@email.com"
              className="hover:text-white transition-colors"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Right Image aligned with Frontend Developer */}
        <div className="flex justify-center mt-14 md:mt-16">
          <div className="w-48 h-48 rounded-full border-4 border-orange-400 overflow-hidden shadow-lg">
            <Image
              src="/1.jpg" // replace with your profile image
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
