"use client";
import React, { useState, useEffect } from "react";

export default function AboutHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-[70vh] flex flex-col justify-center items-center text-center overflow-hidden">
      {/* Dark background with subtle grid */}
      <div className="absolute inset-0 bg-neutral-950"></div>
      
      {/* Subtle animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-600 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Content */}
      <div className="relative z-10 px-4">
        <h1 
          className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          About Me
        </h1>
        
        <p 
          className={`max-w-2xl text-lg md:text-xl text-gray-400 mb-8 leading-relaxed transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          A creative developer who loves building immersive digital experiences
          that blend innovative design with cutting-edge technology.
        </p>

        {/* Stats or highlights */}
        <div 
          className={`flex flex-wrap justify-center gap-8 mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">5+</div>
            <div className="text-sm text-gray-500 mt-1">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
            <div className="text-sm text-gray-500 mt-1">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">100%</div>
            <div className="text-sm text-gray-500 mt-1">Client Satisfaction</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div 
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          <div className="flex flex-col items-center cursor-pointer group">
            <span className="text-sm text-gray-400 mb-2 group-hover:text-gray-200 transition-colors">
              Scroll to explore
            </span>
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center group-hover:border-gray-200 transition-colors">
              <div className="w-1.5 h-3 bg-gray-400 rounded-full mt-2 animate-bounce group-hover:bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(10px);
          }
        }
      `}</style>
    </section>
  );
}