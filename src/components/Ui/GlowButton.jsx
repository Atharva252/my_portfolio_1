"use client";
import React from "react";
import { motion } from "framer-motion";

export default function GlowButton({ 
  href, 
  text, 
  variant = "gradient", // gradient, outline, solid, neon
  size = "md", // sm, md, lg
  icon = null,
  onClick = null,
  className = ""
}) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const variants = {
    gradient: "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg hover:shadow-purple-500/50",
    outline: "bg-transparent border-2 border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-600 hover:text-white shadow-lg hover:shadow-purple-500/50",
    solid: "bg-purple-600 text-white shadow-lg hover:shadow-purple-500/50 hover:bg-purple-700",
    neon: "bg-gray-900 text-cyan-400 border-2 border-cyan-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/80 hover:text-cyan-300"
  };

  const buttonClasses = `
    relative inline-flex items-center justify-center gap-2
    rounded-full font-semibold
    transition-all duration-300
    overflow-hidden group
    ${sizes[size]}
    ${variants[variant]}
    ${className}
  `;

  const ButtonContent = () => (
    <>
      {/* Animated background gradient */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      
      {/* Icon */}
      {icon && <span className="relative z-10">{icon}</span>}
      
      {/* Text */}
      <span className="relative z-10">{text}</span>
      
      {/* Ripple effect on hover */}
      <span className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
    </>
  );

  const MotionButton = motion.button;
  const MotionLink = motion.a;

  if (href) {
    return (
      <MotionLink
        href={href}
        className={buttonClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <ButtonContent />
      </MotionLink>
    );
  }

  return (
    <MotionButton
      onClick={onClick}
      className={buttonClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <ButtonContent />
    </MotionButton>
  );
}

// Showcase component
export function GlowButtonShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-6xl mx-auto space-y-16">
        <h1 className="text-center text-4xl font-bold text-gray-800 dark:text-white mb-16">
          Glow Button Showcase
        </h1>

        {/* Gradient Variants */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Gradient Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <GlowButton text="Small Button" variant="gradient" size="sm" href="#" />
            <GlowButton text="Medium Button" variant="gradient" size="md" href="#" />
            <GlowButton text="Large Button" variant="gradient" size="lg" href="#" />
          </div>
        </div>

        {/* Outline Variants */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Outline Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <GlowButton text="Get Started" variant="outline" size="sm" href="#" />
            <GlowButton text="Learn More" variant="outline" size="md" href="#" />
            <GlowButton text="Contact Us" variant="outline" size="lg" href="#" />
          </div>
        </div>

        {/* Solid Variants */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Solid Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <GlowButton text="Submit" variant="solid" size="sm" href="#" />
            <GlowButton text="Download Now" variant="solid" size="md" href="#" />
            <GlowButton text="Start Free Trial" variant="solid" size="lg" href="#" />
          </div>
        </div>

        {/* Neon Variants */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Neon Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <GlowButton text="Cyberpunk" variant="neon" size="sm" href="#" />
            <GlowButton text="Future Tech" variant="neon" size="md" href="#" />
            <GlowButton text="Matrix Mode" variant="neon" size="lg" href="#" />
          </div>
        </div>

        {/* With Icons */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Buttons with Icons</h2>
          <div className="flex flex-wrap gap-4">
            <GlowButton 
              text="Download" 
              variant="gradient" 
              size="md" 
              href="#"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              }
            />
            <GlowButton 
              text="Send Message" 
              variant="outline" 
              size="md" 
              href="#"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              }
            />
            <GlowButton 
              text="View Projects" 
              variant="solid" 
              size="md" 
              href="#"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              }
            />
          </div>
        </div>

        {/* As onClick Button */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Click Action Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <GlowButton 
              text="Click Me" 
              variant="gradient" 
              size="md" 
              onClick={() => alert('Button clicked!')}
            />
            <GlowButton 
              text="Show Alert" 
              variant="neon" 
              size="md" 
              onClick={() => alert('Neon button clicked!')}
            />
          </div>
        </div>

        {/* Usage Guide */}
        <div className="mt-16 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Props</h2>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
            <li><strong>text</strong>: Button text (required)</li>
            <li><strong>href</strong>: Link URL (optional, creates an anchor tag)</li>
            <li><strong>onClick</strong>: Click handler (optional, creates a button tag)</li>
            <li><strong>variant</strong>: gradient, outline, solid, neon (default: gradient)</li>
            <li><strong>size</strong>: sm, md, lg (default: md)</li>
            <li><strong>icon</strong>: React node for icon (optional)</li>
            <li><strong>className</strong>: Additional CSS classes (optional)</li>
          </ul>
          
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <code className="text-sm text-gray-800 dark:text-gray-200 block whitespace-pre">
{`<GlowButton 
  text="Know More About Me"
  href="/about"
  variant="gradient"
  size="md"
/>`}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}