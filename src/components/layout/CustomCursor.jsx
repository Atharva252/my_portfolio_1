"use client";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Create cursor elements
    const cursor = document.createElement("div");
    const cursorDot = document.createElement("div");
    
    cursor.classList.add("custom-cursor");
    cursorDot.classList.add("custom-cursor-dot");
    
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    // Add styles
    const style = document.createElement("style");
    style.textContent = `
      .custom-cursor,
      .custom-cursor-dot {
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
      }

      .custom-cursor {
        width: 40px;
        height: 40px;
        border: 2px solid rgba(255, 255, 255, 0.8);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        transition: width 0.3s ease, height 0.3s ease, border-color 0.3s ease;
      }

      .custom-cursor-dot {
        width: 8px;
        height: 8px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        transition: width 0.2s ease, height 0.2s ease, background 0.2s ease;
      }

      .custom-cursor.pointer {
        width: 60px;
        height: 60px;
        border-color: rgba(102, 126, 234, 0.8);
        background: rgba(102, 126, 234, 0.1);
      }

      .custom-cursor-dot.pointer {
        width: 12px;
        height: 12px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        box-shadow: 0 0 20px rgba(102, 126, 234, 0.6);
      }

      .custom-cursor.hidden,
      .custom-cursor-dot.hidden {
        opacity: 0;
      }

      * {
        cursor: none !important;
      }

      @media (max-width: 768px) {
        .custom-cursor,
        .custom-cursor-dot {
          display: none;
        }
        
        * {
          cursor: auto !important;
        }
      }
    `;
    document.head.appendChild(style);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    // Mouse move handler
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Mouse over interactive elements
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.onclick ||
        target.classList.contains("cursor-pointer") ||
        window.getComputedStyle(target).cursor === "pointer"
      ) {
        setIsPointer(true);
        cursor.classList.add("pointer");
        cursorDot.classList.add("pointer");
      }
    };

    // Mouse out from interactive elements
    const handleMouseOut = () => {
      setIsPointer(false);
      cursor.classList.remove("pointer");
      cursorDot.classList.remove("pointer");
    };

    // Hide cursor when leaving window
    const handleMouseLeave = () => {
      setIsHidden(true);
      cursor.classList.add("hidden");
      cursorDot.classList.add("hidden");
    };

    // Show cursor when entering window
    const handleMouseEnter = () => {
      setIsHidden(false);
      cursor.classList.remove("hidden");
      cursorDot.classList.remove("hidden");
    };

    // Smooth animation loop
    const animateCursor = () => {
      // Smooth follow effect for main cursor (slower)
      const speed = 0.15;
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;

      // Faster follow for dot
      const dotSpeed = 0.25;
      dotX += (mouseX - dotX) * dotSpeed;
      dotY += (mouseY - dotY) * dotSpeed;
      cursorDot.style.left = `${dotX}px`;
      cursorDot.style.top = `${dotY}px`;

      requestAnimationFrame(animateCursor);
    };

    // Start animation
    animateCursor();

    // Add event listeners
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Cleanup
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cursor.remove();
      cursorDot.remove();
      style.remove();
    };
  }, []);

  return null;
}