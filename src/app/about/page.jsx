"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function About() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = 0,
      h = 0,
      DPR = 1;
    const particles = [];
    const PARTICLE_COUNT = 80;

    const resize = () => {
      DPR = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * DPR));
      canvas.height = Math.max(1, Math.floor(h * DPR));
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          r: 1.5 + Math.random() * 1.5,
        });
      }
    };

    const draw = () => {
      if (!ctx) return;
      ctx.fillStyle = "rgba(6, 10, 20, 0.1)";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(56,189,248,0.1)";
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.2;
            ctx.strokeStyle = `rgba(56,189,248,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.fillStyle = "rgba(56,189,248,0.5)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(draw);
    };

    // initialize
    resize();
    initParticles();
    let raf = requestAnimationFrame(draw);

    // stable resize handler so cleanup can remove exact same function
    const handleResize = () => {
      resize();
      initParticles();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const education = [
    {
      degree: "B.Sc. Information Technology",
      institution: "Mumbai University",
      period: "Aug 2022 — Jun 2025",
      score: "CGPA: 7.3/10",
    },
    {
      degree: "HSC",
      institution: "M.G.H. College of Science",
      period: "2022",
      score: "59.63%",
    },
    {
      degree: "SSC",
      institution: "St. Xavier's High School",
      period: "2020",
      score: "78%",
    },
  ];

  const experience = [
    {
      title: "Full Stack Intern",
      company: "Nexcore Alliance LLP",
      period: "May 2025 — Sep 2025",
      description:
        "Developed and deployed full-stack applications using Node.js, React, and MongoDB. Worked on authentication, API integration, and cloud deployment using Vercel & AWS. Collaborated in an agile environment.",
    },
    {
      title: "Frontend Intern",
      company: "Prodigy Infotech",
      period: "Aug 2024 — Oct 2024",
      description:
        "Built responsive UI components using React and optimized frontend performance. Tested and debugged APIs to ensure seamless interaction and scalability.",
    },
  ];

  const achievements = [
    "Winner — Jetking Tech Competition (2023)",
    "Volunteer — Cybersecurity Awareness Program (2022–2025)",
    "NSS Leader — Community Engagement & Social Awareness (2022–2024)",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <div className="relative min-h-screen bg-[#0a0e1a] text-white overflow-hidden">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-16">
        {/* HERO Section */}
        <motion.section
          className="flex flex-col md:flex-row items-center gap-12 p-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Atharva Prakash Bhintade
            </motion.h1>
            <motion.p
              className="text-xl text-gray-300 leading-relaxed mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Full Stack Web Developer — MERN | AI integration | Cloud deployments. I
              build production-ready web applications focusing on performance,
              maintainability and clean architecture.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <a
                href="/Atharva_Bhintade_FullStack_Resume_Final_V2.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50"
              >
                View Resume
              </a>
              <a
                href="/Atharva_Bhintade_FullStack_Resume_Final_V2.pdf"
                download
                className="px-8 py-4 rounded-xl border-2 border-cyan-400/50 hover:bg-cyan-400/10 font-bold text-lg transition-all duration-300 hover:scale-105"
              >
                Download
              </a>
            </motion.div>
          </motion.div>

          {/* Replace emoji avatar with your image (place profile.jpg in /public) */}
          <motion.div
            className="relative w-64 h-64 md:w-80 md:h-80"
            initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-3xl blur-2xl opacity-40"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.4, 0.6, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-cyan-400/30 bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl">
              <motion.div
                className="relative w-full h-full"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Put your image file in /public/profile.jpg and adjust name below if needed */}
                <Image
                 src="/image.png" 


                  alt="Atharva Bhintade"
                  fill
                  className="object-cover rounded-3xl"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* Education Section */}
        <motion.section
          className="mt-20 mb-32"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            className="text-5xl font-black text-center text-white mb-3"
            variants={itemVariants}
          >
            Education
          </motion.h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-12 mx-auto"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="relative"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="relative p-8 rounded-3xl bg-slate-800/80 backdrop-blur-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-500 h-full">
                  <motion.div
                    className="text-5xl mb-4"
                    animate={{ rotateZ: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: index * 0.3 }}
                  >
                    🎓
                  </motion.div>
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3 hover:text-cyan-300 transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="font-semibold text-gray-300 mb-2">{edu.institution}</p>
                  <p className="text-sm text-gray-400 mb-4">{edu.period}</p>
                  <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30">
                    <span className="text-cyan-400 font-bold">{edu.score}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Professional Journey - Vertical Timeline */}
        <motion.section
          className="mt-32 mb-32"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            className="text-5xl font-black text-center text-white mb-3"
            variants={itemVariants}
          >
            Professional Journey
          </motion.h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-16 mx-auto"></div>

          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Timeline Line - Centered */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-transparent" />

            <div className="space-y-16">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                  variants={itemVariants}
                >
                  {/* Timeline Dot - Centered */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-purple-500 border-4 border-[#0a0e1a] shadow-lg shadow-purple-500/50 z-10" />

                  <motion.div
                    className={`relative group w-full md:w-[48%] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <div className="relative p-8 rounded-3xl bg-slate-800/80 backdrop-blur-xl border border-white/10 group-hover:border-purple-400/50 transition-all duration-500">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="inline-block px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/30 mb-4">
                            <span className="text-purple-400 font-bold text-sm">{exp.period}</span>
                          </div>
                          <h3 className="text-2xl font-bold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors">
                            {exp.title}
                          </h3>
                          <p className="text-lg font-semibold text-gray-300 mb-4">{exp.company}</p>
                        </div>
                        <motion.div className="text-4xl ml-4" animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}>
                          💼
                        </motion.div>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Achievements - Stacked Vertical Cards */}
        <motion.section
          className="mt-32 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="text-5xl font-black text-center text-white mb-3" variants={itemVariants}>
            Achievements & Volunteering
          </motion.h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-12 mx-auto"></div>

          <div className="max-w-3xl mx-auto space-y-6">
            {achievements.map((achievement, index) => (
              <motion.div key={index} className="relative" variants={itemVariants} whileHover={{ x: 10, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                <div className="relative p-8 rounded-3xl bg-slate-800/80 backdrop-blur-xl border border-white/10 hover:border-pink-400/50 transition-all duration-500 flex items-center gap-6">
                  <motion.div className="text-6xl flex-shrink-0" animate={{ scale: [1, 1.15, 1], rotateZ: [0, 5, -5, 0] }} transition={{ duration: 3, repeat: Infinity, delay: index * 0.4 }}>
                    {index === 0 ? "🏆" : index === 1 ? "🛡️" : "🤝"}
                  </motion.div>
                  <p className="text-gray-200 text-xl leading-relaxed font-medium flex-1">{achievement}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
