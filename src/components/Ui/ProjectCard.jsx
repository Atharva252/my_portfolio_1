"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectCard({ project, variant = "modern" }) {
  const [isHovered, setIsHovered] = useState(false);

  // Safety check
  if (!project) {
    return null;
  }

  if (variant === "minimal") {
    return <MinimalCard project={project} />;
  }

  if (variant === "glassmorphism") {
    return <GlassmorphismCard project={project} />;
  }

  // Modern variant (default)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
    >
      {/* Image Section */}
      {project.image && (
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          {/* Overlay buttons */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 backdrop-blur-sm"
              >
                {project.live && (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 bg-white text-gray-900 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-colors duration-300 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </motion.a>
                )}
                {project.github && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 bg-gray-900 text-white rounded-full font-semibold hover:bg-purple-600 transition-colors duration-300 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    GitHub
                  </motion.a>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Content Section */}
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        {project.tech && project.tech.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tech.map((tech, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        )}

        {/* Links - Desktop Only */}
        {!project.image && (
          <div className="flex gap-4 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300 flex items-center gap-1"
              >
                GitHub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 flex items-center gap-1"
              >
                Live Demo
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Decorative gradient border */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-500/30 transition-colors duration-300 pointer-events-none" />
    </motion.div>
  );
}

// Minimal variant
function MinimalCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ x: 8 }}
      className="group p-6 border-l-4 border-purple-500 bg-white dark:bg-gray-800 rounded-r-xl hover:shadow-lg transition-all duration-300"
    >
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
        {project.description}
      </p>
      {project.tech && (
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, idx) => (
            <span key={idx} className="text-xs text-purple-600 dark:text-purple-400 font-medium">
              #{tech}
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-4 text-sm">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 underline">
            GitHub →
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 underline">
            Live →
          </a>
        )}
      </div>
    </motion.div>
  );
}

// Glassmorphism variant
function GlassmorphismCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative p-6 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-2xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
    >
      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
        {project.title}
      </h3>
      <p className="text-gray-700 dark:text-gray-300 opacity-80 mb-4">
        {project.description}
      </p>
      {project.tech && (
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, idx) => (
            <span
              key={idx}
              className="text-xs px-3 py-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 backdrop-blur-sm rounded-full text-white font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            GitHub →
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Live Demo →
          </a>
        )}
      </div>

      {/* Animated gradient background */}
      <motion.div
        animate={{ rotate: isHovered ? 180 : 0 }}
        transition={{ duration: 0.8 }}
        className="absolute -z-10 inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100"
      />
    </motion.div>
  );
}

// Showcase component
export function ProjectCardShowcase() {
  const sampleProject = {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management, secure payment integration, and advanced analytics dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    github: "https://github.com",
    live: "https://example.com"
  };

  const sampleProjectNoImage = {
    title: "AI Task Manager",
    description: "Smart task management with AI-powered prioritization and natural language processing for intuitive task creation.",
    tech: ["Next.js", "OpenAI", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <h1 className="text-center text-4xl font-bold text-gray-800 dark:text-white mb-16">
          Project Card Showcase
        </h1>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Modern Variant (with image)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectCard project={sampleProject} variant="modern" />
            <ProjectCard project={sampleProject} variant="modern" />
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Modern Variant (no image)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectCard project={sampleProjectNoImage} variant="modern" />
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Minimal Variant</h2>
          <div className="space-y-4">
            <ProjectCard project={sampleProjectNoImage} variant="minimal" />
            <ProjectCard project={sampleProjectNoImage} variant="minimal" />
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Glassmorphism Variant</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectCard project={sampleProjectNoImage} variant="glassmorphism" />
            <ProjectCard project={sampleProjectNoImage} variant="glassmorphism" />
          </div>
        </div>
      </div>
    </div>
  );
}