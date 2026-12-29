'use client';

import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { TimelineEntry } from '@/lib/data/timeline';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface TimelineProps {
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  const [expanded, setExpanded] = useState<string[]>([]);

  const toggleEntry = (date: string) => {
    setExpanded(prev => prev.includes(date)
      ? prev.filter(d => d !== date)
      : [...prev, date]
    );
  };

  const isExpanded = (date: string) => expanded.includes(date);

  return (
    <section id="timeline" className="py-24 px-4" aria-labelledby="timeline-heading">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 mb-4 text-[var(--accent)] font-mono text-sm">
            <span className="relative px-2">05</span>
            <span className="relative px-2">Commit History</span>
          </div>
          <h2 id="timeline-heading" className="font-heading text-4xl md:text-5xl font-semibold text-[var(--fg-primary)] text-balance mb-4">
            Commit History
          </h2>
          <p className="text-[var(--fg-secondary)] text-lg">
            <code className="font-mono text-[var(--accent)] bg-[var(--accent-subtle)] px-2 py-0.5 rounded">$ git log --oneline --graph --decorate</code>
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-[var(--border)]" aria-hidden="true" />

          <div className="space-y-8 pl-16">
            {entries.map((entry, index) => (
              <motion.div
                key={entry.date}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Dot and date */}
                <div className="relative flex items-start gap-6">
                  <div className="relative flex-shrink-0">
                    <div
                      className={cn(
                        'w-4 h-4 rounded-full border-2 border-[var(--border)] flex-shrink-0',
                        'transition-all duration-300',
                        entry.type === 'education'
                          ? 'bg-[var(--bg-primary)]'
                          : 'bg-[var(--accent)] border-[var(--accent)]'
                      )}
                      aria-hidden="true"
                    />
                    {/* Pulse ring for latest */}
                    {index === 0 && (
                      <motion.div
                        className="absolute -top-1 -left-1 w-6 h-6 rounded-full border border-[var(--accent)]/50"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-baseline gap-3 mb-2">
                      <time className="font-mono text-sm text-[var(--accent)] font-medium whitespace-nowrap">
                        {entry.date}
                      </time>
                      <span className={cn(
                        'px-2.5 py-0.5 rounded-md text-xs font-medium',
                        entry.type === 'education'
                          ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30'
                          : 'bg-[var(--success)]/20 text-[var(--success)] border border-[var(--success)]/30'
                      )}>
                        {entry.type === 'education' ? 'Education' : 'Experience'}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-[var(--fg-primary)] mb-1">
                      {entry.title}
                    </h3>

                    <p className="text-[var(--fg-secondary)] text-sm mb-3">
                      {entry.organization}
                    </p>

                    <p className="text-[var(--fg-secondary)] leading-relaxed mb-4">
                      {entry.description}
                    </p>

                    {/* Highlights */}
                    <button
                      type="button"
                      onClick={() => toggleEntry(entry.date)}
                      aria-expanded={isExpanded(entry.date)}
                      aria-controls={`highlights-${index}`}
                      className="cursor-pointer flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors select-none"
                    >
                      <span>Highlights &amp; Projects</span>
                      <motion.span
                        animate={{ rotate: isExpanded(entry.date) ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    </button>

                    <motion.div
                      id={`highlights-${index}`}
                      initial={false}
                      animate={{
                        height: isExpanded(entry.date) ? 'auto' : 0,
                        opacity: isExpanded(entry.date) ? 1 : 0,
                        paddingTop: isExpanded(entry.date) ? '1rem' : 0,
                        paddingBottom: isExpanded(entry.date) ? '0.5rem' : 0
                      }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                      inert={!isExpanded(entry.date)}
                    >
                        <div className="space-y-3">
                          {entry.highlights.map((highlight, i) => (
                            <div key={i} className="flex gap-3 text-sm text-[var(--fg-secondary)] leading-relaxed">
                              <span className="text-[var(--accent)] font-mono mt-0.5 flex-shrink-0" aria-hidden="true">▸</span>
                              <span>{highlight}</span>
                            </div>
                          ))}

                          {entry.projects && entry.projects.length > 0 && (
                            <div className="pt-2 border-t border-[var(--border)]">
                              <p className="font-medium text-[var(--fg-primary)] text-sm mb-2">Key Projects:</p>
                              <div className="flex flex-wrap gap-2">
                                {entry.projects.map((proj) => (
                                  <span key={proj} className="px-2.5 py-1 rounded text-xs font-mono bg-[var(--bg-tertiary)] text-[var(--fg-muted)] border border-[var(--border)]">
                                    {proj}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}