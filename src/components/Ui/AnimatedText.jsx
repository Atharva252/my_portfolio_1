"use client";
import React from "react";
import { motion } from "framer-motion";

export default function AnimatedText({ 
  text, 
  className = "",
  animation = "spring", // spring, fade, wave, bounce, rotate, scale
  delay = 0,
  gradient = false,
  once = true
}) {
  // Safety check for text prop
  if (!text || typeof text !== 'string') {
    return null;
  }
  
  const letters = Array.from(text);

  // Animation variants based on type
  const animations = {
    spring: {
      container: {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
          opacity: 1,
          transition: { staggerChildren: 0.04, delayChildren: 0.04 * i + delay },
        }),
      },
      child: {
        visible: {
          opacity: 1,
          y: 0,
          transition: { type: "spring", damping: 12, stiffness: 100 },
        },
        hidden: { opacity: 0, y: 20 },
      },
    },
    fade: {
      container: {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.03, delayChildren: delay },
        },
      },
      child: {
        visible: { opacity: 1, transition: { duration: 0.5 } },
        hidden: { opacity: 0 },
      },
    },
    wave: {
      container: {
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.05, delayChildren: delay },
        },
      },
      child: {
        visible: {
          y: [0, -20, 0],
          transition: {
            y: {
              repeat: Infinity,
              repeatType: "reverse",
              duration: 0.6,
              ease: "easeInOut",
            },
          },
        },
        hidden: { y: 0 },
      },
    },
    bounce: {
      container: {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.05, delayChildren: delay },
        },
      },
      child: {
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: "spring",
            damping: 8,
            stiffness: 200,
            bounce: 0.6,
          },
        },
        hidden: { opacity: 0, y: -50, scale: 0.5 },
      },
    },
    rotate: {
      container: {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.04, delayChildren: delay },
        },
      },
      child: {
        visible: {
          opacity: 1,
          rotateX: 0,
          transition: { duration: 0.5, ease: "easeOut" },
        },
        hidden: { opacity: 0, rotateX: -90 },
      },
    },
    scale: {
      container: {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.05, delayChildren: delay },
        },
      },
      child: {
        visible: {
          opacity: 1,
          scale: 1,
          transition: { type: "spring", damping: 10, stiffness: 100 },
        },
        hidden: { opacity: 0, scale: 0 },
      },
    },
  };

  const selectedAnimation = animations[animation] || animations.spring;

  return (
    <motion.div
      className={`flex justify-center flex-wrap text-center ${className} ${
        gradient ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent" : ""
      }`}
      variants={selectedAnimation.container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          variants={selectedAnimation.child}
          className="inline-block"
          style={{
            transformOrigin: animation === "rotate" ? "center bottom" : "center",
          }}
          whileHover={{
            scale: 1.2,
            color: gradient ? undefined : "#667eea",
            transition: { duration: 0.2 },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Example usage component
export function AnimatedTextShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8 space-y-16">
      <div className="max-w-4xl mx-auto space-y-12">
        <h1 className="text-center text-4xl font-bold text-gray-800 dark:text-white mb-16">
          Animated Text Showcase
        </h1>

        {/* Spring Animation */}
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Spring (Default)</p>
          <AnimatedText
            text="Hello, I'm Atharva"
            className="text-4xl font-bold text-gray-800 dark:text-white"
            animation="spring"
          />
        </div>

        {/* Fade Animation */}
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Fade</p>
          <AnimatedText
            text="Full Stack Developer"
            className="text-4xl font-bold text-gray-800 dark:text-white"
            animation="fade"
          />
        </div>

        {/* Wave Animation */}
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Wave (Continuous)</p>
          <AnimatedText
            text="Creative Designer"
            className="text-4xl font-bold text-gray-800 dark:text-white"
            animation="wave"
            once={false}
          />
        </div>

        {/* Bounce Animation */}
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Bounce</p>
          <AnimatedText
            text="Building Dreams"
            className="text-4xl font-bold text-gray-800 dark:text-white"
            animation="bounce"
          />
        </div>

        {/* Rotate Animation */}
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Rotate</p>
          <AnimatedText
            text="Innovation First"
            className="text-4xl font-bold text-gray-800 dark:text-white"
            animation="rotate"
          />
        </div>

        {/* Scale Animation */}
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Scale</p>
          <AnimatedText
            text="Let's Collaborate"
            className="text-4xl font-bold text-gray-800 dark:text-white"
            animation="scale"
          />
        </div>

        {/* With Gradient */}
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Spring + Gradient</p>
          <AnimatedText
            text="Gradient Magic"
            className="text-5xl font-black"
            animation="spring"
            gradient={true}
          />
        </div>

        {/* Usage Guide */}
        <div className="mt-16 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Props</h2>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>text</strong>: The text to animate (required)</li>
            <li><strong>className</strong>: Additional CSS classes</li>
            <li><strong>animation</strong>: spring, fade, wave, bounce, rotate, scale</li>
            <li><strong>delay</strong>: Delay before animation starts (in seconds)</li>
            <li><strong>gradient</strong>: Apply gradient color (boolean)</li>
            <li><strong>once</strong>: Animate only once (boolean, default: true)</li>
          </ul>
          
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <code className="text-sm text-gray-800 dark:text-gray-200">
              {`<AnimatedText 
  text="Hello World"
  animation="spring"
  gradient={true}
  delay={0.5}
/>`}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}