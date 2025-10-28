import React, { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Amazon Clone Website",
    tech: "Tech Stack: HTML, CSS",
    description:
      "A front-end Amazon clone website built using HTML and CSS, replicating Amazon's homepage layout.",
    features: [
      "Fully responsive Amazon-style layout",
      "Header, banner, and product section design",
      "Hover effects and clean UI",
      "Footer with navigation links",
    ],
    github: "https://github.com/sakshi-jadhav18/Amazon-Clone-Project",
  },
  {
    title: "Rock Paper Scissors Game",
    tech: "Tech Stack: HTML, CSS, JavaScript",
    description:
      "A fun and interactive rock-paper-scissors game playable in the browser.",
    features: [
      "Random computer choice generation",
      "Score tracking system",
      "Attractive UI with animations",
      "Instant result display",
    ],
    github: "https://github.com/sakshi-jadhav18/rock-paper-scissors",
  },
  {
    title: "Calories Detection Project",
    tech: "Tech Stack: HTML, CSS, JavaScript, imgbb API, FileReader",
    description:
      "A web app to detect calories from uploaded food images using the imgbb API and JavaScript.",
    features: [
      "Upload food image and preview instantly",
      "Uses FileReader for image processing",
      "API integration with imgbb for image hosting",
      "Displays approximate calorie estimation",
    ],
    github: "https://github.com/sakshi-jadhav18/Calories-detection-project",
  },
  {
    title: "Mobile Sales Data Dashboard",
    tech: "Tech Stack: Power BI, DAX",
    description:
      "An analytical dashboard for visualizing mobile sales data and insights.",
    features: [
      "Interactive charts and KPIs",
      "Region-wise and brand-wise sales analysis",
      "Dynamic filters and slicers",
      "Visual storytelling with Power BI",
    ],
    github: "https://github.com/sakshi-jadhav18/-A-Mobile-Sales-Data-Dashboard-",
  },
];

export default function Projects() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(false);

  const changeSlide = (direction) => {
    setFade(true);
    setTimeout(() => {
      if (direction === "next") {
        setIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
      } else {
        setIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
      }
      setFade(false);
    }, 500);
  };

  // 🕒 Auto slide every 2 seconds (right to left)
  useEffect(() => {
    const interval = setInterval(() => {
      changeSlide("next");
    }, 2000); // 2000ms = 2 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[70vh] bg-[#0f1011] flex flex-col justify-center items-center text-white">
      <h1 className="text-3xl font-bold mb-6 text-white">Projects</h1>

      <div className="relative w-[80%] md:w-[55%] lg:w-[40%] h-[350px] bg-[#1c1d1f] p-4 rounded-2xl shadow-lg border border-gray-500/40 transition-transform duration-300 hover:scale-[1.02] hover:shadow-orange-400/20">
        <div
          className={`flex flex-col md:flex-row items-center gap-4 h-full transition-opacity duration-500 ${
            fade ? "opacity-0" : "opacity-100"
          }`}
        >
          {/* Icon Section */}
          <div className="bg-[#111] w-28 h-28 rounded-xl flex justify-center items-center">
            <div className="bg-orange-400 w-16 h-16 rounded-full flex justify-center items-center">
              <div className="bg-[#0f1011] w-8 h-8 rounded-full"></div>
            </div>
          </div>

          {/* Text Section */}
          <div className="text-center md:text-left flex-1 flex flex-col justify-center">
            <h2 className="text-lg font-bold text-white mb-1">
              {projects[index].title}
            </h2>
            <p className="text-sm text-gray-200 mb-2">{projects[index].tech}</p>
            <p className="text-sm text-gray-300 mb-2">
              {projects[index].description}
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
              {projects[index].features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>

            {/* GitHub Button */}
            <button
              onClick={() => window.open(projects[index].github, "_blank")}
              className="mt-4 inline-flex items-center gap-1 bg-[#38bdf8] text-white px-3 py-1.5 rounded-full hover:bg-[#fb923c] transition-all duration-300 text-sm font-semibold w-fit shadow-md hover:shadow-blue-500/30"
            >
              <FaGithub className="text-base" />
              <span>View on GitHub</span>
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => changeSlide("prev")}
          className="absolute left-[-25px] top-1/2 transform -translate-y-1/2 bg-orange-400 text-black w-7 h-7 flex justify-center items-center rounded-full hover:bg-orange-500 transition text-lg font-bold"
        >
          &lt;
        </button>
        <button
          onClick={() => changeSlide("next")}
          className="absolute right-[-25px] top-1/2 transform -translate-y-1/2 bg-orange-400 text-black w-7 h-7 flex justify-center items-center rounded-full hover:bg-orange-500 transition text-lg font-bold"
        >
          &gt;
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {projects.map((_, i) => (
            <span
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${
                i === index ? "bg-orange-400" : "bg-gray-600"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
}
