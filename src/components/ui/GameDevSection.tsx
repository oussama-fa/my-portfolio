'use client';

import { motion } from 'motion/react';
import { gameProjects } from '@/lib/data/gameProjects';
import { GameCartridge } from './GameCartridge';
import { cn } from '@/lib/utils';

export function GameDevSection() {
  return (
    <section id="game-dev" className="py-24 px-4" aria-labelledby="game-dev-heading">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-[var(--accent)] font-mono text-sm">
            <span className="relative px-2">03</span>
            <span className="relative px-2">Game Dev Lab</span>
          </div>
          <h2 id="game-dev-heading" className="font-heading text-4xl md:text-5xl font-semibold text-[var(--fg-primary)] text-balance mb-4">
            Game Development Lab
          </h2>
          <p className="text-[var(--fg-secondary)] text-lg max-w-2xl mx-auto leading-relaxed">
            Two games built from scratch in C with MiniLibX — no engines, no frameworks.
            Just systems programming, graphics pipelines, and the math that makes it work.
          </p>
        </div>

        {/* Game Cartridges */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {gameProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <GameCartridge project={project} />
            </motion.div>
          ))}
        </div>

        {/* Tech Foundation Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-16 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
              <svg className="h-6 w-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-[var(--fg-primary)] mb-2">Built on MiniLibX</h3>
              <p className="text-[var(--fg-secondary)] leading-relaxed">
                Both games use <strong>MiniLibX</strong> — a minimal X11 wrapper from the 42 curriculum.
                No SDL, no OpenGL abstraction, no game loops provided. Every frame, every pixel, every input event handled manually.
                This teaches the graphics pipeline from the ground up: event loops, double-buffering, sprite sheets, collision detection, and raycasting mathematics.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}