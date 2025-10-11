"use client";
import React, { useState, useEffect, useRef } from "react";

export default function Laptop3D() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [codeIndex, setCodeIndex] = useState(0);
  const containerRef = useRef(null);

  const codeLines = [
    { color: "text-purple-400", text: "import React from 'react';" },
    { color: "text-blue-400", text: "" },
    { color: "text-pink-400", text: "function App() {" },
    { color: "text-gray-400", text: "  return (" },
    { color: "text-green-400", text: "    <div className='container'>" },
    { color: "text-yellow-400", text: "      <h1>Hello World</h1>" },
    { color: "text-green-400", text: "    </div>" },
    { color: "text-gray-400", text: "  );" },
    { color: "text-pink-400", text: "}" },
    { color: "text-blue-400", text: "" },
    { color: "text-purple-400", text: "export default App;" },
  ];

  useEffect(() => {
    // Typing animation only
    const interval = setInterval(() => {
      setCodeIndex((prev) => (prev + 1) % (codeLines.length + 5));
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    // Removed mouse interaction
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[600px] flex items-center justify-center bg-neutral-950"
    >
      {/* Laptop 3D representation */}
      <div className="relative">
        {/* Laptop Base */}
        <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
          {/* Screen */}
          <div className="w-96 h-64 bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-t-3xl border-8 border-neutral-900 shadow-2xl relative overflow-hidden">
            {/* Screen content - Code Editor */}
            <div className="absolute inset-2 bg-neutral-950 rounded-lg overflow-hidden border border-neutral-800">
              {/* Editor Header */}
              <div className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border-b border-neutral-800">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 text-xs text-gray-400 font-mono">App.jsx</span>
              </div>

              {/* Code Content */}
              <div className="p-4 space-y-1 text-xs font-mono overflow-hidden">
                {codeLines.map((line, i) => (
                  <div
                    key={i}
                    className={`${line.color} transition-all duration-300 ${
                      i <= codeIndex ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                    }`}
                  >
                    <span className="text-gray-600 mr-4">{String(i + 1).padStart(2, '0')}</span>
                    {line.text}
                    {i === Math.min(codeIndex, codeLines.length - 1) && codeIndex < codeLines.length && (
                      <span className="inline-block w-2 h-4 bg-blue-400 ml-1 animate-pulse"></span>
                    )}
                  </div>
                ))}
              </div>

              {/* Status Bar */}
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-1 bg-blue-600 text-xs text-white">
                <span>⚡ Running</span>
                <span>React • JavaScript</span>
              </div>
            </div>

            {/* Screen glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent pointer-events-none"></div>
            
            {/* Reflection effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
          </div>

          {/* Shadow under screen */}
          <div className="w-[450px] h-8 bg-black/40 rounded-full blur-2xl -mt-2 mx-auto"></div>
        </div>
      </div>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}