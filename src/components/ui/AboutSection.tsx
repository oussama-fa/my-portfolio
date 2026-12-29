'use client';

import { motion } from 'motion/react';
import { Server, Gamepad2, Terminal, GitBranch } from 'lucide-react';

const focusAreas = [
  {
    icon: Terminal,
    title: 'Systems Programming',
    description: 'C, C++, Rust — memory management, concurrency, kernel interfaces, performance optimization',
    color: '#06B6D4',
  },
  {
    icon: Server,
    title: 'Backend & Infrastructure',
    description: 'Docker, Nginx, PostgreSQL, WebSockets, distributed systems, CI/CD pipelines',
    color: '#22C55E',
  },
  {
    icon: Gamepad2,
    title: 'Graphics & Game Tech',
    description: 'Raycasting (cub3d), 2D engines (so_long), OpenGL, MiniLibX, real-time rendering',
    color: '#F59E0B',
  },
  {
    icon: GitBranch,
    title: 'C++ Mastery',
    description: 'Cpp00–Cpp09: OOP, templates, STL, RAII, exceptions, casts, modern C++ patterns',
    color: '#A855F7',
  },
];

const journey = [
  { year: '2022', title: 'First Steps', desc: 'Self-taught C, algorithms, data structures', icon: '🌱' },
  { year: '2023–2024', title: 'Academic Foundation', desc: 'Faculty of Economic & Social Sciences, Fès', icon: '📚' },
  { year: 'Feb 2024', title: 'Zone01 Oujda', desc: '4-week Golang intensive — concurrency, backend', icon: '⚡' },
  { year: 'Oct 2024', title: '1337 Khouribga', desc: '42 Network — peer-to-peer systems curriculum', icon: '🎯' },
];

export function AboutSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-24 px-4" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-flex items-center gap-2 mb-4 text-[var(--accent)] font-mono text-sm"
          >
            <span className="relative px-2">01</span>
            <span className="relative px-2">About</span>
          </motion.div>
          <motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-[var(--fg-primary)] text-balance mb-4 max-w-3xl mx-auto"
          >
            My name is OUSSAMA FARAH
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
            className="text-[var(--fg-secondary)] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            I&apos;m a computer science student at 1337 (42 Network). I&apos;m a Full Stack Developer passionate about systems programming, constantly learning and building from the ground up.
          </motion.p>
        </div>

        {/* Focus Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {focusAreas.map((area, i) => (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="group relative p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] hover:-translate-y-1"
            >
              <div className="mb-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--bg-tertiary)] flex items-center justify-center mb-4 group-hover:bg-[var(--accent)]/10 transition-colors">
                  <area.icon className="h-6 w-6 text-[var(--fg-secondary)] group-hover:text-[var(--accent)] transition-colors" aria-hidden="true" style={{ color: area.color }} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-[var(--fg-primary)] mb-2">{area.title}</h3>
                <p className="text-[var(--fg-secondary)] text-sm leading-relaxed">{area.description}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.article>
          ))}
        </motion.div>

        {/* Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--fg-primary)] mb-4">The Path Here</h3>
            <p className="text-[var(--fg-secondary)] max-w-xl mx-auto">No traditional CS degree. Just curiosity, late nights, and the 42 curriculum.</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--border)] -translate-x-1/2" />
            <div className="space-y-8">
              {journey.map((step, i) => (
                <motion.div
                  key={step.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  className="relative flex items-start gap-6"
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full border-2 border-[var(--border)] bg-[var(--bg-primary)] flex items-center justify-center z-10 ${i % 2 === 0 ? 'ml-auto' : ''}`}>
                    <span className="text-xl">{step.icon}</span>
                  </div>
                  <div className={`w-full md:w-1/2 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] ${i % 2 === 0 ? 'text-right' : ''}`}>
                    <div className="text-[var(--accent)] font-mono text-sm font-semibold mb-1">{step.year}</div>
                    <h4 className="font-heading text-lg font-semibold text-[var(--fg-primary)] mb-2">{step.title}</h4>
                    <p className="text-[var(--fg-secondary)] text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Current Focus */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-8 text-center"
        >
          <h3 className="font-heading text-2xl font-semibold text-[var(--fg-primary)] mb-3">Currently</h3>
          <p className="text-[var(--fg-secondary)] mb-4 max-w-xl mx-auto">
            Open to internships and junior roles in software engineering.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--bg-primary)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors"
            >
              View Projects
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--border)] text-[var(--fg-primary)] font-semibold text-sm hover:bg-[var(--bg-tertiary)] hover:border-[var(--accent)] transition-all cursor-pointer"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Get in Touch
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}