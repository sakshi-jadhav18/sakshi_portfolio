import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="fixed w-full top-0 left-0 bg-black text-white shadow-md z-50">
      <div className="w-full flex justify-between items-center px-6 py-4">
        {/* Logo / Name (Left) */}
        <h1 className="text-2xl font-bold">
          <span className="text-orange-400">Sakshi</span>{" "}
          <span className="text-white">Jadhav</span>
        </h1>

        {/* Menu Items (Center) */}
        <ul className="hidden md:flex items-center space-x-10 font-medium absolute left-1/2 transform -translate-x-1/2 text-lg">
          <li>
            <a
              href="#about"
              className="hover:text-orange-400 hover:underline decoration-orange-400 underline-offset-4"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#education"
              className="hover:text-orange-400 hover:underline decoration-orange-400 underline-offset-4"
            >
              Education
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="hover:text-orange-400 hover:underline decoration-orange-400 underline-offset-4"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#certifications"
              className="hover:text-orange-400 hover:underline decoration-orange-400 underline-offset-4"
            >
              Certifications
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-orange-400 hover:underline decoration-orange-400 underline-offset-4"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Social Icons (Right) */}
        <div className="hidden md:flex items-center space-x-6">
          <a
            href="https://github.com/sakshi-jadhav18"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-400 text-2xl hover:underline decoration-orange-400 underline-offset-4"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/sakshi-jadhav-9b67a6316"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-400 text-2xl hover:underline decoration-orange-400 underline-offset-4"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
