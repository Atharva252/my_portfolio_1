"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiGit,
  SiPostman,
  SiVercel,
  SiJsonwebtokens as SiJwt,
  SiOpenai,
} from "react-icons/si";
import { FaAws, FaGoogle } from "react-icons/fa";
import { PiBrain } from "react-icons/pi";

export default function Home() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const canvas3DRef = useRef(null);

  // Background particle animation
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
      ctx.fillStyle = "rgba(6, 10, 20, 0.1)";
      ctx.fillRect(0, 0, w, h);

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

    resize();
    initParticles();
    let raf = requestAnimationFrame(draw);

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

  // 3D Coding Object Animation
  useEffect(() => {
    const canvas = canvas3DRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = 0, h = 0, DPR = 1;
    let rotation = 0;

    const resize = () => {
      DPR = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * DPR));
      canvas.height = Math.max(1, Math.floor(h * DPR));
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const drawCodeCube = () => {
      // Clear canvas with transparency
      ctx.clearRect(0, 0, w, h);

      const centerX = w / 2;
      const centerY = h / 2;
      const size = Math.min(w, h) * 0.25;

      rotation += 0.008;

      // Create more complex 3D structure - nested cubes
      const drawCube = (scale, offsetZ = 0) => {
        const vertices = [
          [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
          [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
        ];

        const rotated = vertices.map(([x, y, z]) => {
          x *= scale;
          y *= scale;
          z = z * scale + offsetZ;
          
          // Rotate around Y axis
          let newX = x * Math.cos(rotation) - z * Math.sin(rotation);
          let newZ = x * Math.sin(rotation) + z * Math.cos(rotation);
          // Rotate around X axis
          let newY = y * Math.cos(rotation * 0.7) - newZ * Math.sin(rotation * 0.7);
          newZ = y * Math.sin(rotation * 0.7) + newZ * Math.cos(rotation * 0.7);
          // Slight Z rotation
          let finalX = newX * Math.cos(rotation * 0.3) - newY * Math.sin(rotation * 0.3);
          let finalY = newX * Math.sin(rotation * 0.3) + newY * Math.cos(rotation * 0.3);
          
          return [finalX, finalY, newZ];
        });

        // Sort faces by Z-depth for proper rendering
        const faces = [
          [0, 1, 2, 3], [4, 5, 6, 7], // front, back
          [0, 1, 5, 4], [2, 3, 7, 6], // bottom, top
          [0, 3, 7, 4], [1, 2, 6, 5], // left, right
        ];

        const faceDepths = faces.map(face => {
          const avgZ = face.reduce((sum, i) => sum + rotated[i][2], 0) / 4;
          return { face, avgZ };
        }).sort((a, b) => a.avgZ - b.avgZ);

        // Draw faces with depth-based opacity
        faceDepths.forEach(({ face, avgZ }) => {
          const projected = face.map(i => {
            const [x, y, z] = rotated[i];
            const perspective = size / (5 + z);
            return [centerX + x * perspective, centerY + y * perspective];
          });

          const opacity = 0.15 + (avgZ + 2) * 0.1;
          const gradient = ctx.createLinearGradient(
            projected[0][0], projected[0][1],
            projected[2][0], projected[2][1]
          );
          gradient.addColorStop(0, `rgba(34, 211, 238, ${opacity})`);
          gradient.addColorStop(1, `rgba(168, 85, 247, ${opacity})`);

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.moveTo(projected[0][0], projected[0][1]);
          for (let i = 1; i < projected.length; i++) {
            ctx.lineTo(projected[i][0], projected[i][1]);
          }
          ctx.closePath();
          ctx.fill();
        });

        // Draw edges
        const edges = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];

        edges.forEach(([i, j]) => {
          const [x1, y1, z1] = rotated[i];
          const [x2, y2, z2] = rotated[j];
          const scale1 = size / (5 + z1);
          const scale2 = size / (5 + z2);
          const px1 = centerX + x1 * scale1;
          const py1 = centerY + y1 * scale1;
          const px2 = centerX + x2 * scale2;
          const py2 = centerY + y2 * scale2;

          const gradient = ctx.createLinearGradient(px1, py1, px2, py2);
          gradient.addColorStop(0, "rgba(34, 211, 238, 0.9)");
          gradient.addColorStop(1, "rgba(168, 85, 247, 0.9)");

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px1, py1);
          ctx.lineTo(px2, py2);
          ctx.stroke();
        });

        // Draw glowing vertices
        rotated.forEach(([x, y, z]) => {
          const scale = size / (5 + z);
          const px = centerX + x * scale;
          const py = centerY + y * scale;

          const gradient = ctx.createRadialGradient(px, py, 0, px, py, 6);
          gradient.addColorStop(0, "rgba(34, 211, 238, 1)");
          gradient.addColorStop(0.5, "rgba(168, 85, 247, 0.6)");
          gradient.addColorStop(1, "rgba(168, 85, 247, 0)");

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fill();
        });
      };

      // Draw multiple nested cubes for depth
      drawCube(1.2, 0);
      drawCube(0.8, 0.5);
      drawCube(0.5, -0.3);

      // Add orbiting code particles
      const time = Date.now() * 0.001;
      const symbols = ['{ }', '</>', '[ ]', '( )', '<>', '{}', '||', '&&'];
      symbols.forEach((symbol, i) => {
        const angle = (i / symbols.length) * Math.PI * 2 + time * 0.8;
        const radius = size * 1.8;
        const orbitY = Math.sin(time * 1.5 + i) * size * 0.4;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius * 0.6 + orbitY;

        const opacity = 0.4 + Math.sin(time * 3 + i) * 0.3;
        ctx.fillStyle = `rgba(34, 211, 238, ${opacity})`;
        ctx.font = "bold 20px monospace";
        ctx.textAlign = "center";
        ctx.shadowColor = "rgba(34, 211, 238, 0.8)";
        ctx.shadowBlur = 10;
        ctx.fillText(symbol, x, y);
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(drawCodeCube);
    };

    resize();
    let raf = requestAnimationFrame(drawCodeCube);

    const handleResize = () => resize();
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const skills = [
    { name: "React.js", icon: <SiReact />, color: "from-cyan-400 to-blue-500" },
    { name: "Node.js", icon: <SiNodedotjs />, color: "from-green-400 to-emerald-500" },
    { name: "Express.js", icon: <SiExpress />, color: "from-gray-400 to-gray-600" },
    { name: "MongoDB", icon: <SiMongodb />, color: "from-green-500 to-teal-500" },
    { name: "JavaScript", icon: <SiJavascript />, color: "from-yellow-400 to-orange-500" },
    { name: "HTML5", icon: <SiHtml5 />, color: "from-orange-500 to-red-500" },
    { name: "CSS3", icon: <SiCss3 />, color: "from-blue-400 to-indigo-500" },
    { name: "TailwindCSS", icon: <SiTailwindcss />, color: "from-cyan-300 to-blue-400" },
    { name: "Git", icon: <SiGit />, color: "from-red-500 to-pink-500" },
    { name: "Postman", icon: <SiPostman />, color: "from-orange-400 to-red-400" },
    { name: "Vercel", icon: <SiVercel />, color: "from-gray-200 to-gray-400" },
    { name: "AWS", icon: <FaAws />, color: "from-orange-400 to-yellow-500" },
    { name: "JWT", icon: <SiJwt />, color: "from-indigo-400 to-purple-500" },
    { name: "ChatGPT", icon: <SiOpenai />, color: "from-emerald-400 to-green-500" },
    { name: "Claude AI", icon: <PiBrain />, color: "from-pink-400 to-rose-500" },
    { name: "Gemini AI", icon: <FaGoogle />, color: "from-blue-300 to-indigo-400" },
  ];

  const projects = [
    {
      title: "Smart Expense Splitter",
      desc: "Full-stack expense management app with JWT authentication and real-time updates.",
      tech: ["React", "Node.js", "MongoDB", "JWT"],
      github: "https://github.com/Atharva252/Smart-Expense-Spiltter-for-PGs-and-Rommmates1",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
    },
    {
      title: "Tailor E-Commerce",
      desc: "Product catalog, cart, checkout, secure login for online tailoring platform.",
      tech: ["React", "Express", "MongoDB"],
      github: "https://github.com/Atharva252/Tailor-e-commerce-website",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    },
    {
      title: "Task Manager Frontend",
      desc: "React-based task manager UI with CRUD operations and authentication flow.",
      tech: ["React", "TailwindCSS", "REST API"],
      github: "https://github.com/Atharva252/Task-Manager-Frontend",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    },
    {
      title: "Botanical Eye",
      desc: "AI-powered plant recognition app integrating generative AI capabilities.",
      tech: ["AI/ML", "React", "Gemini AI"],
      github: "https://github.com/Atharva252/plant-_disease_detection-Botanical_eye-",
      image: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=800&q=80",
    },
  ];

  // Letter animation variants for name
  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const name = "Atharva Prakash Bhintade";

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#0a0e1a] text-white overflow-hidden"
    >
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-0" />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative z-10 flex items-center justify-between min-h-screen px-6 md:px-12 py-20"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="overflow-hidden">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black">
                {name.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
                    style={{ whiteSpace: char === " " ? "pre" : "normal" }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl text-gray-300 leading-relaxed"
            >
              Full Stack Web Developer — MERN | AI integration | Cloud deployments. I
              build production-ready applications focused on performance and design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-5"
            >
              <a
                href="/contact"
                className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50"
              >
                let's Connect
              </a>
              <a
                href="\Atharva_Bhintade_FullStack_Resume_Final_V2 (2).pdf"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-xl border-2 border-cyan-400/50 hover:bg-cyan-400/10 font-bold text-lg transition-all duration-300 hover:scale-105"
              >
                Resume
              </a>
            </motion.div>
          </div>

          {/* Right: 3D Coding Object */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative w-full h-[500px] lg:h-[600px]"
          >
            <canvas
              ref={canvas3DRef}
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="relative z-10 min-h-screen flex items-center px-6 py-28 md:py-32"
      >
        <div className="max-w-6xl mx-auto w-full space-y-10">
          <h2 className="text-5xl font-black text-center text-white mb-3">Technical Skills</h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-12 mx-auto"></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                className="p-8 rounded-3xl bg-slate-800/80 backdrop-blur-xl border border-white/10 hover:border-white/30 hover:shadow-cyan-500/10 hover:shadow-xl transition-all duration-300 flex flex-col items-center"
                initial={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-6xl text-cyan-400 mb-4">{skill.icon}</div>
                <h3
                  className={`text-lg font-semibold bg-gradient-to-br ${skill.color} bg-clip-text text-transparent`}
                >
                  {skill.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="relative z-10 min-h-screen flex items-center px-6 py-28 md:py-32"
      >
        <div className="max-w-6xl mx-auto w-full space-y-10">
          <h2 className="text-5xl font-black text-center text-white mb-3">Projects</h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-12 mx-auto"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                className="rounded-3xl overflow-hidden bg-slate-800/80 backdrop-blur-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-cyan-500/10 hover:shadow-xl"
                initial={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-white hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 text-sm rounded-full bg-slate-700/50 border border-white/10 text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 font-bold transition-all duration-300 hover:scale-105"
                  >
                    View Source Code
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}