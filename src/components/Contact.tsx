"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="min-h-[50vh] py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-4xl font-orbitron font-bold text-neon-blue mb-8">
          Get In Touch
        </h2>
        <p className="text-lg text-gray-300 mb-8">
          有兴趣合作？随时联系我！
        </p>
        <a
          href="mailto:your@email.com"
          className="inline-block px-8 py-4 bg-neon-blue text-space-900 font-semibold rounded-full hover:bg-white transition-colors"
        >
          Send Email
        </a>
      </motion.div>
    </section>
  );
}
