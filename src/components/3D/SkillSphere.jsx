"use client";
import React, { useState, useEffect } from "react";

// Sample skills with ratings - use actual logo images or emojis
const skills = [
  { name: "React", emoji: "⚛️", rating: 5, color: "#61DAFB" },
  { name: "Next.js", emoji: "▲", rating: 5, color: "#FFFFFF" },
  { name: "JavaScript", emoji: "🟨", rating: 5, color: "#F7DF1E" },
  { name: "TypeScript", emoji: "🔷", rating: 4, color: "#3178C6" },
  { name: "Node.js", emoji: "🟢", rating: 4, color: "#339933" },
  { name: "Python", emoji: "🐍", rating: 4, color: "#3776AB" },
  { name: "MongoDB", emoji: "🍃", rating: 4, color: "#47A248" },
  { name: "Docker", emoji: "🐳", rating: 3, color: "#2496ED" },
  { name: "AWS", emoji: "☁️", rating: 3, color: "#FF9900" },
  { name: "Tailwind", emoji: "💨", rating: 5, color: "#06B6D4" },
  { name: "Git", emoji: "🔀", rating: 5, color: "#F05032" },
  { name: "Figma", emoji: "🎨", rating: 4, color: "#F24E1E" },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-3 h-3"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      ))}
    </div>
  );
}

export default function SkillSphere() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.002);
    }, 16);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 15,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 15,
    });
  };

  return (
    <section className="relative py-20 px-4 bg-neutral-950 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Technical Skills
          </h2>
          <div className="h-1 w-40 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg">
            {hoveredIndex !== null ? (
              <span className="inline-flex items-center gap-3">
                <span className="text-3xl">{skills[hoveredIndex].emoji}</span>
                <span className="text-white font-semibold text-xl">
                  {skills[hoveredIndex].name}
                </span>
                <span className="text-yellow-400 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>
                      {i < skills[hoveredIndex].rating ? "★" : "☆"}
                    </span>
                  ))}
                </span>
              </span>
            ) : (
              "Hover over any skill to see proficiency level"
            )}
          </p>
        </div>

        {/* 3D Sphere Object */}
        <div
          className="relative w-full h-[700px] flex items-center justify-center perspective-1000"
          onMouseMove={handleMouseMove}
          style={{
            transform: `rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* Central core with wireframe */}
          <div className="absolute w-80 h-80 rounded-full border-2 border-white/10 flex items-center justify-center">
            {/* Inner circles */}
            <div className="absolute w-64 h-64 rounded-full border border-white/5"></div>
            <div className="absolute w-48 h-48 rounded-full border border-white/5"></div>
            <div className="absolute w-32 h-32 rounded-full border border-white/10 bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{skills.length}</div>
                <div className="text-xs text-gray-400">Skills</div>
              </div>
            </div>
            
            {/* Horizontal and vertical lines */}
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="absolute w-0.5 h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
          </div>

          {/* Skill icons orbiting */}
          {skills.map((skill, index) => {
            const angle = (index / skills.length) * Math.PI * 2 + rotation;
            const radius = 200;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * Math.sin(rotation * 2) * 80;
            const z = Math.sin(angle) * radius;
            const scale = (z + radius) / (radius * 2);
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={skill.name}
                className="absolute top-1/2 left-1/2 transition-all duration-300"
                style={{
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${0.6 + scale * 0.4})`,
                  zIndex: Math.floor(scale * 100),
                  opacity: 0.4 + scale * 0.6,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`relative cursor-pointer transition-all duration-500 ${
                    isHovered ? 'scale-125' : ''
                  }`}
                >
                  {/* Skill card */}
                  <div
                    className="relative w-24 h-28 rounded-2xl backdrop-blur-md border-2 transition-all duration-500 flex flex-col items-center justify-center gap-2 p-3"
                    style={{
                      backgroundColor: `${skill.color}15`,
                      borderColor: isHovered ? skill.color : `${skill.color}40`,
                      boxShadow: isHovered ? `0 0 40px ${skill.color}80` : `0 0 20px ${skill.color}30`,
                    }}
                  >
                    {/* Icon/Emoji or Image */}
                    <div className="text-4xl transition-all duration-300">
                      {skill.emoji}
                      {/* Replace with actual logo images like this: */}
                      {/* <img src="/logos/react.svg" alt={skill.name} className="w-12 h-12" /> */}
                    </div>

                    {/* Name */}
                    <div className="text-xs font-bold text-white text-center truncate w-full px-1">
                      {skill.name}
                    </div>

                    {/* Rating on hover */}
                    <div
                      className={`transition-all duration-300 text-yellow-400 ${
                        isHovered ? 'opacity-100 max-h-6' : 'opacity-0 max-h-0'
                      } overflow-hidden`}
                    >
                      <StarRating rating={skill.rating} />
                    </div>

                    {/* Glow effect */}
                    <div
                      className={`absolute inset-0 rounded-2xl transition-opacity duration-500 blur-xl -z-10 ${
                        isHovered ? 'opacity-40' : 'opacity-0'
                      }`}
                      style={{ backgroundColor: skill.color }}
                    ></div>
                  </div>

                  {/* Connecting line */}
                  {isHovered && (
                    <svg
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-20"
                      style={{ width: '500px', height: '500px' }}
                    >
                      <line
                        x1="250"
                        y1="250"
                        x2={250 - x}
                        y2={250 - y}
                        stroke={skill.color}
                        strokeWidth="2"
                        opacity="0.6"
                        strokeDasharray="5,5"
                      />
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          ></div>
        ))}
      </div>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.5); }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}