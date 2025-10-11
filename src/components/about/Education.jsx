import React, { useState, useEffect, useRef } from "react";

// Sample education data - replace with your actual data
const education = [
  {
    degree: "Bachelor of Computer Science",
    institution: "University of Technology",
    year: "2018 - 2022",
    description: "Specialized in software engineering and web development",
    gpa: "3.8/4.0"
  },
  {
    degree: "High School Diploma",
    institution: "Central High School",
    year: "2014 - 2018",
    description: "Focus on Mathematics and Computer Science",
  }
];

export default function Education() {
  const [visibleItems, setVisibleItems] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            education.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => [...new Set([...prev, index])]);
              }, index * 150);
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

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-3 text-white">
              Education
            </h2>
            <div className="h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
          </div>
          <p className="text-gray-400 mt-4 text-lg">
            My academic journey and qualifications
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gray-700 to-transparent transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`relative transition-all duration-700 ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-white rounded-full transform -translate-x-1/2 z-10 ring-4 ring-neutral-950">
                  <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20"></div>
                </div>

                {/* Content card */}
                <div
                  className={`ml-16 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-[52%]" : "md:pl-[52%]"
                  }`}
                >
                  <div className="group relative bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-all duration-300 hover:shadow-2xl hover:shadow-white/5">
                    {/* Hover gradient effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Year badge */}
                      <div className="inline-block mb-3">
                        <span className="px-3 py-1 text-xs font-semibold bg-white/10 text-white rounded-full border border-white/20">
                          {edu.year}
                        </span>
                      </div>

                      {/* Degree */}
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-100 transition-colors">
                        {edu.degree}
                      </h3>

                      {/* Institution */}
                      <p className="text-gray-400 text-lg mb-2 flex items-center gap-2">
                        <svg
                          className="w-5 h-5 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                          />
                        </svg>
                        {edu.institution}
                      </p>

                      {/* Optional description */}
                      {edu.description && (
                        <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                          {edu.description}
                        </p>
                      )}

                      {/* Optional GPA or achievements */}
                      {edu.gpa && (
                        <div className="mt-4 pt-4 border-t border-neutral-800">
                          <span className="text-sm text-gray-400">
                            GPA: <span className="text-white font-semibold">{edu.gpa}</span>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Decorative corner */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}