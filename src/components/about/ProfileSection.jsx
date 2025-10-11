import React, { useState, useEffect } from "react";

export default function ProfileSection() {
  const [isVisible, setIsVisible] = useState(false);

  const skills = ["React", "Next.js", "JavaScript", "UI/UX"];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative py-20 px-4 bg-neutral-950 overflow-hidden">
      {/* Subtle background effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-16">
          
          {/* Profile Image Section */}
          <div 
            className={`relative group transition-all duration-1000 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            {/* Animated ring - rotates slowly when not hovering, faster on hover */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-75 blur-sm transition-all duration-700 group-hover:blur-md group-hover:opacity-100 group-hover:scale-110 animate-spin-slow group-hover:animate-spin-fast"></div>
            
            {/* Profile container */}
            <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center border-4 border-neutral-900 transition-all duration-500 group-hover:scale-105 group-hover:shadow-blue-500/50">
              {/* Replace with actual image if available */}
              {/* <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /> */}
              <span className="text-white text-5xl md:text-6xl font-bold tracking-wider transition-all duration-500 group-hover:scale-110">JD</span>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-full shadow-xl">
              <span className="text-white text-sm font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Available for work
              </span>
            </div>
          </div>

          {/* Content Section */}
          <div 
            className={`max-w-lg text-center md:text-left transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Title */}
            <div className="mb-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
                About Me
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto md:mx-0"></div>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Hi! I'm a passionate developer who loves building creative and
              interactive web experiences. I specialize in crafting modern,
              user-friendly applications that make an impact.
            </p>

            {/* Skills list */}
            <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start mb-8">
              <span className="text-gray-500 text-sm">Skilled in:</span>
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm font-medium rounded-full bg-neutral-800 text-gray-400"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center md:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">5+</div>
                <div className="text-xs text-gray-500">Years Exp</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">50+</div>
                <div className="text-xs text-gray-500">Projects</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">30+</div>
                <div className="text-xs text-gray-500">Clients</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="px-6 py-3 bg-white text-neutral-900 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                Download CV
              </button>
              <button className="px-6 py-3 bg-neutral-800 text-white font-semibold rounded-lg border border-neutral-700 hover:bg-neutral-700 transition-all duration-300 hover:scale-105">
                Contact Me
              </button>
            </div>

            {/* Social links */}
            <div className="flex gap-4 mt-8 justify-center md:justify-start">
              {['github', 'linkedin', 'twitter'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all duration-300 hover:scale-110"
                >
                  <span className="text-xs uppercase font-semibold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .group:hover .animate-spin-slow {
          animation: spin-slow 2s linear infinite;
        }
      `}</style>
    </section>
  );
}