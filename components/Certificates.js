/* eslint-disable react/no-unescaped-entities */

import React from "react";

const Certifications = () => {
  return (
    // 🔹 Wrapped with section and added scroll-mt & pt
    <section id="certifications" className="pt-28 scroll-mt-24 flex justify-center items-center py-24 bg-gradient-to-b from-[#0a0a1a] to-[#1a1a2e]">
      <div className="bg-[#1f1f2e] p-8 rounded-2xl border border-white/30 shadow-[0_0_25px_rgba(251,146,60,0.6)] max-w-3xl w-full">
        {/* Heading */}
        <h2 className="text-center text-2xl font-bold text-orange-400 mb-6">
          <span className="relative inline-block">
            Certifications & Achievements
            <span className="absolute left-1/2 transform -translate-x-1/2 bottom-[-6px] w-full h-[2px] bg-orange-400 rounded-md"></span>
          </span>
        </h2>

        {/* List */}
        <ul className="list-disc list-inside text-gray-300 space-y-3 text-base">
          <li>"Introduction to Generative AI Studio" (July 2025)</li>
          <li>Power BI 7-Hour Free Course (Jun 2025)</li>
          <li>Web Development Bootcamp with HTML CSS PHP MySQL Wordpress (April 2025)</li>
          <li>Code; Without Barriers training program, organized by Microsoft and Ratan Tata (2024)</li>
          <li>Deloitte Data Analytics Virtual Job Simulation (Jun 2024)</li>
          <li>Python for data science, AI and development (2023)</li>
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
