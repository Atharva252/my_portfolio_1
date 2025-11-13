"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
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

  return (
    <div className="relative min-h-screen bg-[#0a0e1a] text-white">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center p-8 rounded-3xl bg-slate-800/40 backdrop-blur-md border border-white/10 shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Left Section */}
          <div className="flex-1 text-left space-y-6 md:pr-10">
            <h2 className="text-3xl font-bold text-white mb-3">Get in Touch</h2>
            <div className="w-16 h-1 bg-indigo-500 rounded mb-4"></div>
            <p className="text-gray-300 max-w-md">
              Have questions, opportunities, or feedback? I'd love to hear from you.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-cyan-400 text-xl" />
                <p className="text-lg font-medium text-white">atharvabhintade@gmail.com</p>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-green-400 text-xl" />
                <p className="text-lg font-medium text-white">+91 7977378490</p>
              </div>
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-pink-400 text-xl" />
                <p className="text-lg font-medium text-white">Nerul, Navi Mumbai</p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex gap-4">
              <a
                href="https://wa.me/917977378490"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg bg-green-500/20 border border-green-400/30 hover:bg-green-500/30 hover:border-green-400 transition-all duration-300 hover:scale-110"
                title="WhatsApp"
              >
                <FaWhatsapp size={24} className="text-green-400" />
              </a>
              <a
                href="https://www.linkedin.com/in/atharva-bhintade-40ba6a270"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg bg-blue-500/20 border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-400 transition-all duration-300 hover:scale-110"
                title="LinkedIn"
              >
                <FaLinkedin size={24} className="text-blue-400" />
              </a>
              <a
                href="https://github.com/Atharva252"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg bg-gray-500/20 border border-gray-400/30 hover:bg-gray-500/30 hover:border-gray-400 transition-all duration-300 hover:scale-110"
                title="GitHub"
              >
                <FaGithub size={24} className="text-gray-300" />
              </a>
            </div>
          </div>

          {/* Right Section - Illustration */}
          <motion.div
            className="flex-1 flex justify-center mt-10 md:mt-0"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="p-4 rounded-2xl bg-slate-700/30 backdrop-blur-sm border border-white/10">
              <img
                src="/ima.png"
                alt="Contact Illustration"
                width="400"
                height="400"
                className="rounded-xl"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}