/* eslint-disable react/no-unescaped-entities */

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function WelcomePage({ message }) {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-black via-yellow-800 to-yellow-600 transition-all duration-700">
      <div className="bg-black text-center text-white p-10 rounded-3xl shadow-2xl w-[350px]">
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

export default function Welcome() {
  const router = useRouter();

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

  useEffect(() => {
    if (index < messages.length) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 2000); 
      return () => clearTimeout(timer);
    } else {
      // जेव्हा messages संपतील तेव्हा मुख्य page (/ म्हणजे app/page.js) वर redirect कर
      router.push("app/page.js");
    }
  }, [index, messages.length, router]);

  return (
    <WelcomePage message={messages[index]} />
  );
}
