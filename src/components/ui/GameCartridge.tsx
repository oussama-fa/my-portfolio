'use client';

import { GitBranch, Play, ArrowRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { GameProject } from '@/lib/data/gameProjects';
import { cn } from '@/lib/utils';

interface GameCartridgeProps {
  project: GameProject;
}

export function GameCartridge({ project }: GameCartridgeProps) {
  return (
    <article className={cn(
      'relative overflow-hidden rounded-2xl p-0',
      project.cartridgeClass,
      'transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:-translate-y-1'
    )}>
      {/* Preview/Thumbnail Area */}
      <div className="relative aspect-video overflow-hidden bg-[var(--bg-tertiary)]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="font-mono text-6xl md:text-8xl text-[var(--accent)]/20 mb-4" aria-hidden="true">
              {project.borderChar.repeat(3)}
            </div>
            <h4 className="font-heading text-xl font-semibold text-[var(--fg-primary)] mb-2">
              {project.name}
            </h4>
            <p className="text-[var(--fg-muted)] font-mono text-sm">
              {project.tech.join(' · ')}
            </p>
          </div>
        </div>
        {/* Corner brackets */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[var(--accent)]/30" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[var(--accent)]/30" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[var(--accent)]/30" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[var(--accent)]/30" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[var(--accent)] font-mono text-lg mr-2" aria-hidden="true">
              {project.borderChar}{project.borderChar}{project.borderChar}
            </span>
            <h3 className="font-heading text-2xl font-semibold text-[var(--fg-primary)] inline">
              {project.name}
            </h3>
          </div>
          <span className="text-[var(--fg-muted)] font-mono text-xs whitespace-nowrap">
            {project.tech.join(' · ')}
          </span>
        </div>

        {/* Description */}
        <p className="text-[var(--fg-secondary)] leading-relaxed">
          {project.description}
        </p>

        {/* Features */}
        <ul className="space-y-2" role="list">
          {project.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-[var(--fg-secondary)] group">
              <span className="text-[var(--accent)] font-mono mt-0.5 flex-shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true">
                {project.borderChar}
              </span>
              <span className="leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-3 border-t border-[var(--border)]">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-secondary)] font-medium text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-subtle)] transition-all"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            Source Code
          </a>

          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-secondary)] font-medium text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-subtle)] transition-all"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Demo Video
            </a>
          )}

          {project.deepDiveIds.length > 0 && (
            <a
              href={`#deep-dives`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--accent)] text-[var(--accent)] font-medium text-sm hover:bg-[var(--accent-subtle)] transition-all"
            >
              Technical Deep Dive
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}