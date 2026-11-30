'use client';

import { motion } from 'motion/react';
import { GitBranch, ChevronDown, Code, ExternalLink } from 'lucide-react';
import { DeepDive } from '@/lib/data/deepDives';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface DeepDiveCardProps {
  deepDive: DeepDive;
  index: number;
}

export function DeepDiveCard({ deepDive, index }: DeepDiveCardProps) {
  const [open, setOpen] = useState(false);

  const categoryLabels: Record<string, string> = {
    graphics: 'Graphics',
    systems: 'Systems',
    network: 'Network',
    devops: 'DevOps',
    fullstack: 'Full Stack',
  };

  const projectCategoryMap: Record<string, string> = {
    cub3d: 'graphics',
    philosophers: 'systems',
    minishell: 'systems',
    irc: 'network',
    inception: 'devops',
    ft_transcendence: 'fullstack',
    push_swap: 'systems',
  };

  const category = projectCategoryMap[deepDive.projectId] || 'systems';

  return (
    <motion.article
      className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header - always visible */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
        aria-expanded={open}
        aria-controls={`deep-dive-content-${deepDive.id}`}
      >
        <div className="flex-1 min-w-0 pr-8">
          <div className="flex items-center gap-3 mb-1">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30">
              {categoryLabels[category]}
            </span>
            <span className="text-[var(--fg-muted)] font-mono text-xs">{deepDive.projectName}</span>
          </div>
          <h3 className="font-heading text-xl font-semibold text-[var(--fg-primary)] truncate">
            {deepDive.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 text-[var(--fg-muted)] flex-shrink-0">
          <Code className="h-5 w-5" aria-hidden="true" />
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex-shrink-0"
          >
            <ChevronDown className="h-5 w-5" aria-hidden="true" />
          </motion.span>
        </div>
      </button>

      {/* Expandable Content */}
      <motion.div
        id={`deep-dive-content-${deepDive.id}`}
        className="overflow-hidden"
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0, paddingTop: open ? '1.5rem' : 0, paddingBottom: open ? '1.5rem' : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ height: open ? 'auto' : 0 }}
      >
        <div className="px-6 pb-6 border-t border-[var(--border)] pt-4">
          {/* Concept */}
          <div className="mb-6">
            <h4 className="font-medium text-[var(--fg-primary)] mb-2 flex items-center gap-2">
              <Code className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Concept
            </h4>
            <p className="text-[var(--fg-secondary)] leading-relaxed">{deepDive.concept}</p>
          </div>

          {/* Key Points */}
          <div className="mb-6">
            <h4 className="font-medium text-[var(--fg-primary)] mb-3 flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Key Points
            </h4>
            <ul className="space-y-2" role="list">
              {deepDive.explanation.map((point, i) => (
                <li key={i} className="flex gap-3 text-sm text-[var(--fg-secondary)] leading-relaxed">
                  <span className="text-[var(--accent)] font-mono mt-0.5 flex-shrink-0" aria-hidden="true">▸</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* GitHub Link */}
          <div className="flex items-center justify-between">
            <a
              href={deepDive.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              View Full Source
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}