"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-2xl text-center"
      >
        <h2 className="text-4xl font-orbitron font-bold text-neon-blue mb-8">
          About Me
        </h2>
        <div className="w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden border-4 border-neon-blue shadow-lg shadow-neon-blue/30">
          <div className="w-full h-full bg-space-700 flex items-center justify-center text-4xl">
            👨‍💻
          </div>
        </div>
        <p className="text-lg text-gray-300 leading-relaxed">
          我是一名全栈开发者，热爱技术创新和用户体验。
          专注于 Web 开发，喜欢探索新技术。
        </p>
        <div className="flex justify-center gap-6 mt-8">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-neon-blue transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-neon-blue transition-colors"
          >
            Twitter
          </a>
          <a
            href="mailto:your@email.com"
            className="text-gray-400 hover:text-neon-blue transition-colors"
          >
            Email
          </a>
        </div>
      </motion.div>
    </section>
  );
}
