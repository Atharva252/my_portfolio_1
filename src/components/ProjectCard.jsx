"use client";

import { motion } from "framer-motion";

export default function ProjectCard({ title, desc, github, live }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.04)] p-5 rounded-2xl shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm mt-2 text-gray-400">{desc}</p>
        </div>
        <div className="flex flex-col items-end">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="text-xs px-3 py-1 rounded-md border border-[rgba(255,255,255,0.04)] hover:bg-[rgba(56,189,248,0.06)]"
          >
            GitHub
          </a>
          {live && (
            <a
              href={live}
              className="text-xs mt-2 px-3 py-1 rounded-md border border-[rgba(255,255,255,0.04)] hover:bg-[rgba(139,92,246,0.06)]"
              target="_blank"
              rel="noreferrer"
            >
              Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
