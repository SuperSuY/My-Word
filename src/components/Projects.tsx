"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Project 1",
    description: "A brief description of the project",
    tech: ["React", "Node.js", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Project 2",
    description: "Another amazing project",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    title: "Project 3",
    description: "Something cool built with AI",
    tech: ["Python", "OpenAI", "FastAPI"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl font-orbitron font-bold text-neon-blue mb-12 text-center">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="block p-6 bg-space-800 rounded-xl border border-space-600 hover:border-neon-blue hover:shadow-lg hover:shadow-neon-blue/20 transition-all group"
            >
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-neon-blue transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 bg-space-700 rounded text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
