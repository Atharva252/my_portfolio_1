import React, { useState, useEffect, useRef } from "react";

// Sample journey data - replace with your actual data
const journey = [
  {
    title: "Started Web Development",
    description: "Began my journey into web development, learning HTML, CSS, and JavaScript fundamentals.",
    year: "2018",
    icon: "🚀"
  },
  {
    title: "First Freelance Project",
    description: "Successfully completed my first client project, building a responsive business website.",
    year: "2019",
    icon: "💼"
  },
  {
    title: "Joined Tech Startup",
    description: "Joined a fast-growing startup as a frontend developer, working with React and modern frameworks.",
    year: "2020",
    icon: "🏢"
  },
  {
    title: "Led Development Team",
    description: "Promoted to team lead, managing a team of 5 developers on multiple projects.",
    year: "2022",
    icon: "👥"
  },
  {
    title: "Launched Personal Brand",
    description: "Started my own development agency, focusing on creative web experiences.",
    year: "2024",
    icon: "✨"
  }
];

export default function Journey() {
  const [visibleItems, setVisibleItems] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            journey.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => [...new Set([...prev, index])]);
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (!journey || !Array.isArray(journey)) {
    return <div>No journey data available</div>;
  }

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-3 text-white">
              My Journey
            </h2>
            <div className="h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
          </div>
          <p className="text-gray-400 mt-4 text-lg">
            The path that shaped who I am today
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gray-700 to-transparent transform md:-translate-x-1/2"></div>

          <div className="space-y-16">
            {journey.map((item, index) => (
              <div
                key={index}
                className={`relative transition-all duration-700 ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-x-0"
                    : index % 2 === 0
                    ? "opacity-0 -translate-x-10"
                    : "opacity-0 translate-x-10"
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-8 md:left-1/2 top-8 transform -translate-x-1/2 z-10">
                  <div className="relative">
                    {/* Pulsing ring */}
                    <div className="absolute inset-0 w-12 h-12 bg-white rounded-full opacity-20 animate-ping"></div>
                    {/* Icon container */}
                    <div className="relative w-12 h-12 bg-neutral-900 border-2 border-white rounded-full flex items-center justify-center text-2xl shadow-lg">
                      {item.icon || "📍"}
                    </div>
                  </div>
                </div>

                {/* Content card */}
                <div
                  className={`ml-20 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-[52%]" : "md:pl-[52%]"
                  }`}
                >
                  <div className="group relative bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-white transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-105">
                    {/* Year badge */}
                    <div className="absolute -top-3 left-6">
                      <span className="px-4 py-1.5 text-sm font-bold bg-white text-neutral-900 rounded-full shadow-lg">
                        {item.year}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="mt-4">
                      {/* Title */}
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gray-100 transition-colors">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                        {item.description}
                      </p>
                    </div>

                    {/* Decorative corner glow */}
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/5 to-transparent rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Arrow indicator for desktop */}
                    <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 ${
                      index % 2 === 0 ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
                    }`}>
                      <div className="w-4 h-4 bg-neutral-900 border-t-2 border-r-2 border-neutral-800 rotate-45 group-hover:border-white transition-colors duration-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 text-gray-500 text-sm">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-gray-700"></div>
            <span>And the journey continues...</span>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-gray-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
}