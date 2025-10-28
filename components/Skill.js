import React from "react";
import { FaPython, FaJava, FaReact, FaDatabase } from "react-icons/fa";
import { SiJavascript, SiCplusplus, SiHtml5, SiCss3 } from "react-icons/si";

export default function Skill() {
  const skills = [
    { name: "Python", icon: <FaPython className="text-yellow-400" /> },
    { name: "Java", icon: <FaJava className="text-red-500" /> },
    { name: "C++", icon: <SiCplusplus className="text-blue-500" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-300" /> },
    { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
    { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <SiCss3 className="text-blue-400" /> },
    { name: "Databases", icon: <FaDatabase className="text-green-400" /> },
  ];

  return (
    <div className="h-[70vh] bg-gradient-to-br from-gray-900 to-gray-800 text-white flex flex-col items-center py-16">
      {/* Title */}
      <h1 className="text-4xl font-bold text-orange-400 mb-10">My Skills</h1>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-4xl">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center bg-gray-800 rounded-2xl p-6 shadow-lg hover:scale-105 hover:shadow-orange-400/50 transition"
          >
            <div className="text-5xl mb-4">{skill.icon}</div>
            <h2 className="text-lg font-semibold">{skill.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
