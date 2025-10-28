import React, { useEffect, useRef, useState } from "react";
import Image from 'next/image';

const educationData = [
  {
    degree: "Bachelor of Science – B.Sc (Artificial Intelligence)",
    college: "Yashwantrao Chavan Institute of Science ,Satara",
    period: "July 2023 – july 2026",
    grade: "9.82 CGPA",
    description: `I completed my Bachelor's in Artificial Intelligence at YCIS College,Satara, with a focus on Artificial Intelligence concepts. During my studies, I built a strong foundation in AI, machine learning, and programming fundamentals, and enhanced my practical skills by participating in workshops, technical projects, and AI-related events..`,
    logo: "/3.jpg",
    side: "left",
  },
  {
    degree: "12th (Senior Secondary Education)",
    college: "Yashwantrao Chavan Institute of Science ,Satara",
    period: "2022 – 2023",
    grade: "58.83%",
    description: `I completed my Senior Secondary (12th Grade) with a focus on Science stream, where I studied Physics, Chemistry, and Mathematics. This gave me the analytical base to pursue computer science in higher education.`,
    logo: "/3.jpg",
    side: "right",
  },
  {
    degree: "10th (Secondary Education)",
    college: "MERU VIDYAMANDIR WAGHESHWAR ",
    period: "2020 – 2021",
    grade: "86.80%",
    description: `I completed my Secondary (10th Grade), where I gained a strong foundation in mathematics, science, and logical problem-solving, which inspired me to pursue computer science.`,
    logo: "/4.jpg",
    side: "left",
  },
];

function EducationCard({ edu }) {
  const ref = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(ref.current);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`mb-16 flex w-full relative transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* LEFT side */}
      <div className="w-1/2 flex justify-end pr-12">
        {edu.side === "left" && (
          <div className="bg-[#1f1f2e] border border-white p-6 rounded-xl shadow-lg w-[70%] text-left hover:shadow-purple-500/30 transition transform hover:scale-105">
            <h2 className="text-xl font-bold text-orange-400 mb-2">{edu.degree}</h2>
            <h3 className="text-gray-300 mb-1">{edu.college}</h3>
            <span className="text-gray-400 text-sm">{edu.period}</span>
            <p className="text-gray-300 mt-3">{edu.description}</p>
            <span className="text-gray-400 mt-3 block font-semibold">{edu.grade}</span>
          </div>
        )}
      </div>

      {/* Timeline Logo */}
      <div className="flex justify-center items-center w-14 h-14 rounded-full bg-gray-900 border-4 border-purple-500 absolute left-1/2 transform -translate-x-1/2 z-10">
        <Image
          src={edu.logo}
          alt={edu.college}
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>

      {/* RIGHT side */}
      <div className="w-1/2 flex justify-start pl-12">
        {edu.side === "right" && (
          <div className="bg-[#1f1f2e] border border-white p-6 rounded-xl shadow-lg w-[70%] text-left hover:shadow-purple-500/30 transition transform hover:scale-105">
            <h2 className="text-xl font-bold text-orange-400 mb-2">{edu.degree}</h2>
            <h3 className="text-gray-300 mb-1">{edu.college}</h3>
            <span className="text-gray-400 text-sm">{edu.period}</span>
            <p className="text-gray-300 mt-3">{edu.description}</p>
            <span className="text-gray-400 mt-3 block font-semibold">{edu.grade}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// 🔹 Wrapped entire timeline inside <section id="education">
export default function EducationTimeline() {
  return (
    <section id="education" className="min-h-screen pt-28 scroll-mt-24 bg-gradient-to-b from-[#0a0a1a] to-[#1a1a2e] text-white py-20 px-6 md:px-16">
      <h1 className="text-4xl font-bold text-center text-orange-400 mb-6">EDUCATION</h1>
      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
        My education has been a journey of learning and development. Here are the details of my academic background.
      </p>

      <div className="relative container mx-auto">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-purple-500"></div>

        {educationData.map((edu, index) => (
          <EducationCard key={index} edu={edu} />
        ))}
      </div>
    </section>
  );
}
