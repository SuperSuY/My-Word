"use client";

import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import StarField from "@/components/StarField";
import Earth from "@/components/Earth";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      {/* Hero Section */}
      <div className="h-screen relative">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 30], fov: 75 }}>
            <ambientLight intensity={0.1} />
            <StarField />
            <Earth />
          </Canvas>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-orbitron font-bold text-center mb-4"
          >
            <span className="text-neon-blue">Your</span>{" "}
            <span className="text-white">Name</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 font-inter text-center"
          >
            Full Stack Developer
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute bottom-10"
          >
            <div className="animate-bounce">
              <svg
                className="w-6 h-6 text-neon-blue"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
      
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
