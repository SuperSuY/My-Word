# 个人主页实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 创建星际探索主题的个人主页，包含 3D 星空粒子背景和地球

**Architecture:** 使用 React Three Fiber 实现 3D 效果，结合 Next.js App Router 构建页面

**Tech Stack:** Next.js 14, TypeScript, React Three Fiber, @react-three/drei, Tailwind CSS, Framer Motion

---

## Task 1: 初始化 Next.js 项目

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`

**Step 1: 创建 package.json**

```json
{
  "name": "oh-my-word",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "@react-three/fiber": "^8.16.8",
    "@react-three/drei": "^9.109.2",
    "three": "^0.166.1",
    "framer-motion": "^11.3.8"
  },
  "devDependencies": {
    "@types/node": "^20.14.12",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@types/three": "^0.166.0",
    "typescript": "^5.5.4",
    "tailwindcss": "^3.4.7",
    "postcss": "^8.4.40",
    "autoprefixer": "^10.4.19",
    "eslint": "^8.57.0",
    "eslint-config-next": "14.2.5"
  }
}
```

**Step 2: 创建 next.config.ts**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
};

export default nextConfig;
```

**Step 3: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**Step 4: 创建 tailwind.config.ts**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          900: "#050510",
          800: "#0a0a1a",
          700: "#1a1a2e",
          600: "#2d2d44",
        },
        neon: {
          blue: "#00d4ff",
          purple: "#7b2cbf",
          pink: "#ff006e",
        },
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        inter: ["Inter", "Noto Sans SC", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 5: 创建 postcss.config.mjs**

```javascript
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
```

**Step 6: 创建 src/app/globals.css**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --space-900: #050510;
  --space-800: #0a0a1a;
  --neon-blue: #00d4ff;
  --neon-purple: #7b2cbf;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--space-900);
  color: white;
  font-family: 'Inter', 'Noto Sans SC', sans-serif;
  overflow-x: hidden;
}

::selection {
  background: var(--neon-blue);
  color: var(--space-900);
}
```

**Step 7: 创建 src/app/layout.tsx**

```typescript
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name - Personal Homepage",
  description: "Personal homepage built with Next.js and Three.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

**Step 8: 创建 src/app/page.tsx**

```typescript
export default function Home() {
  return (
    <main className="min-h-screen">
      <h1 className="text-4xl font-orbitron text-neon-blue">
        Welcome to Space
      </h1>
    </main>
  );
}
```

**Step 9: 安装依赖**

Run: `pnpm install`

**Step 10: 验证项目构建**

Run: `pnpm build`

Expected: Build success

---

## Task 2: 实现 3D 星空粒子背景

**Files:**
- Create: `src/components/StarField.tsx`

**Step 1: 创建星空粒子组件**

```typescript
"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarFieldProps {
  count?: number;
}

export default function StarField({ count = 5000 }: StarFieldProps) {
  const mesh = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 100;
      positions[i3 + 1] = (Math.random() - 0.5) * 100;
      positions[i3 + 2] = (Math.random() - 0.5) * 100;
      sizes[i] = Math.random() * 0.5 + 0.1;
    }
    
    return { positions, sizes };
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.0002;
      mesh.current.rotation.x += 0.0001;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#ffffff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}
```

**Step 2: 更新 page.tsx 引入 3D 场景**

```typescript
"use client";

import { Canvas } from "@react-three/fiber";
import StarField from "@/components/StarField";

export default function Home() {
  return (
    <main className="h-screen w-full">
      <Canvas camera={{ position: [0, 0, 30], fov: 75 }}>
        <StarField />
      </Canvas>
    </main>
  );
}
```

**Step 3: 运行构建验证**

Run: `pnpm build`

Expected: Build success

---

## Task 3: 实现 3D 地球

**Files:**
- Create: `src/components/Earth.tsx`
- Modify: `src/app/page.tsx`

**Step 1: 创建地球组件**

```typescript
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

export default function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group position={[8, 2, -10]}>
      <Sphere ref={meshRef} args={[3, 64, 64]}>
        <meshStandardMaterial
          color="#1a1a2e"
          emissive="#00d4ff"
          emissiveIntensity={0.1}
          metalness={0.8}
          roughness={0.2}
        />
      </Sphere>
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
    </group>
  );
}
```

**Step 2: 更新 page.tsx 添加地球**

```typescript
"use client";

import { Canvas } from "@react-three/fiber";
import StarField from "@/components/StarField";
import Earth from "@/components/Earth";

export default function Home() {
  return (
    <main className="h-screen w-full">
      <Canvas camera={{ position: [0, 0, 30], fov: 75 }}>
        <ambientLight intensity={0.1} />
        <StarField />
        <Earth />
      </Canvas>
    </main>
  );
}
```

**Step 3: 运行构建验证**

Run: `pnpm build`

Expected: Build success

---

## Task 4: 实现 Hero 区域（文字 + 动画）

**Files:**
- Modify: `src/app/page.tsx`

**Step 1: 更新 page.tsx 添加 Hero 内容**

```typescript
"use client";

import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import StarField from "@/components/StarField";
import Earth from "@/components/Earth";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 30], fov: 75 }}>
          <ambientLight intensity={0.1} />
          <StarField />
          <Earth />
        </Canvas>
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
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
    </main>
  );
}
```

**Step 2: 运行构建验证**

Run: `pnpm build`

Expected: Build success

---

## Task 5: 实现关于我、技能、作品集、联系方式

**Files:**
- Create: `src/components/About.tsx`
- Create: `src/components/Skills.tsx`
- Create: `src/components/Projects.tsx`
- Create: `src/components/Contact.tsx`
- Modify: `src/app/page.tsx`

**Step 1: 创建 About 组件**

```typescript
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
          <img
            src="/avatar.jpg"
            alt="Avatar"
            className="w-full h-full object-cover"
          />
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
```

**Step 2: 创建 Skills 组件**

```typescript
"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
];

export default function Skills() {
  return (
    <section className="min-h-screen py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl font-orbitron font-bold text-neon-blue mb-12 text-center">
          Skills
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <motion.span
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="px-6 py-3 bg-space-800 rounded-full text-white border border-neon-purple/30 hover:border-neon-purple hover:shadow-lg hover:shadow-neon-purple/20 transition-all cursor-default"
            >
              {skill.name}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
```

**Step 3: 创建 Projects 组件**

```typescript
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
```

**Step 4: 创建 Contact 组件**

```typescript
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
```

**Step 5: 更新 page.tsx 整合所有组件**

```typescript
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
```

**Step 6: 运行构建验证**

Run: `pnpm build`

Expected: Build success

---

## Task 6: 最终验证

**Step 1: 运行 lint 检查**

Run: `pnpm lint`

Expected: No errors

**Step 2: 运行 typecheck**

Run: `pnpm typecheck`

Expected: No errors

**Step 3: 最终构建**

Run: `pnpm build`

Expected: Build success

---

**Plan complete and saved to `docs/plans/2026-03-12-personal-homepage-implementation.md`.** 

**两个执行选项：**

**1. Subagent-Driven（本会话）** - 每个任务派发新的 subagent，任务间审查，快速迭代

**2. Parallel Session（单独会话）** - 在 worktree 中开新会话，使用 executing-plans，批量执行带检查点

**选择哪种方式？**
