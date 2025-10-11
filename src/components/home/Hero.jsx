"use client";
import React from "react";
import { motion } from "framer-motion";
import Laptop3D from "@/components/3D/Laptop3D";

const GlowButton = ({ href, text }) => (
  <a
    href={href}
    className="relative px-8 py-3 font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full overflow-hidden group transition-all duration-300 hover:scale-105"
  >
    <span className="relative z-10">{text}</span>
    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
  </a>
);

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Name */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="space-y-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl font-medium text-blue-500"
            >
              Hello, I'm
            </motion.div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Atharva
              </span>
            </h1>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <p className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-gray-200">
              Full-Stack Developer
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md leading-relaxed">
              Crafting modern web experiences with passion and precision. 
              Turning ideas into elegant, functional digital solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlowButton href="/about" text="Know More About Me" />
          </motion.div>
        </motion.div>

        {/* Right Side - Laptop3D */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:flex justify-center items-center relative max-w-xs w-64"
        >
          <Laptop3D />
        </motion.div>
      </div>
    </section>
  );
}