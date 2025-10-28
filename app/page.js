/* eslint-disable react/no-unescaped-entities */

"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Skill from "@/components/Skill";
import Project from "@/components/Project";
import Edu from "@/components/Edu";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";

function WelcomePage({ message }) {
  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center transition-all duration-700"
      style={{ backgroundImage: "url('/2.jpg')" }} 
    >
      <div className="bg-black/70 text-center text-white p-10 rounded-3xl shadow-2xl w-[350px]">
        <h1 className="text-3xl font-bold text-yellow-400 mb-4">{message}</h1>
        <p className="text-gray-200 mb-6">
          I'm delighted to have you here.
          <br />
          Enjoy exploring my portfolio!
        </p>
        <div className="flex justify-center">
          <span className="text-4xl text-yellow-400">⭐</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const messages = [
    "Bienvenue!",      // French
    "Welcome!",        // English
    "स्वागत आहे!",     // Marathi
    "Willkommen!",     // German
    "Bienvenido!",     // Spanish
    "Benvenuto!",      // Italian
    "ようこそ!",        // Japanese
    "欢迎!",            // Chinese
  ];

  const [index, setIndex] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    if (showWelcome) {
      if (index < messages.length) {
        const timer = setTimeout(() => {
          setIndex((prev) => prev + 1);
        }, 700);
        return () => clearTimeout(timer);
      } else {
        setShowWelcome(false); // messages संपले की main page दाखवा
      }
    }
  }, [index, showWelcome]);

  if (showWelcome) {
    return <WelcomePage message={messages[index]} />;
  }

  return (
    <>
      <Navbar />

      {/* About + Skill Section (first section, padding for navbar) */}
      <section id="about" className="scroll-mt-24">
        <About />
        <Skill />
      </section>

      {/* Education Section */}
      <section id="education" className="scroll-mt-24">
        <Edu />
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-24">
        <Project />
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="scroll-mt-24">
        <Certificates />
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24">
        <Contact />
      </section>
    </>
  );
}
