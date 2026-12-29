'use client';

import Image from 'next/image';
import { GitBranch, ExternalLink, Play, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '@/lib/data/projects';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const categoryLabels: Record<Project['category'], string> = {
    fullstack: 'Full Stack',
    systems: 'Systems',
    graphics: 'Graphics',
    network: 'Network',
    devops: 'DevOps',
  };

  const [showSubProjects, setShowSubProjects] = useState(false);

  return (
    <motion.article
      className={cn(
        'project-card group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]',
        'flex flex-col h-full'
      )}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-[var(--bg-tertiary)]">
        <Image
          src={project.thumbnail}
          alt={`${project.name} project thumbnail`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Action buttons on hover */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--bg-primary)] font-semibold text-sm text-center hover:bg-[var(--accent-hover)] transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-primary)] font-semibold text-sm text-center hover:border-[var(--accent)] hover:bg-[var(--accent-subtle)] transition-all flex items-center justify-center gap-2"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Demo Video
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-secondary)] font-semibold text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-subtle)] transition-all flex items-center justify-center gap-2"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              Source
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30">
            {categoryLabels[project.category]}
          </span>
          {project.featured && (
            <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--warning)]/20 text-[var(--warning)] border border-[var(--warning)]/30">
              Featured
            </span>
          )}
          {project.isGroup && (
            <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--fg-muted)]/20 text-[var(--fg-muted)] border border-[var(--fg-muted)]/30">
              {project.subProjects?.length || 0} projects
            </span>
          )}
        </div>

        <h3 className="font-heading text-xl font-semibold text-[var(--fg-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors">
          {project.name}
        </h3>

        <div className="prose prose-invert max-w-none text-[var(--fg-secondary)] text-sm leading-relaxed mb-4 flex-1">
          <p dangerouslySetInnerHTML={{ __html: project.description }} />
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-4" role="list" aria-label="Technologies used">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--fg-muted)] border border-[var(--border)]"
              role="listitem"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30">
              +{project.stack.length - 6} more
            </span>
          )}
        </div>

        {/* Sub-projects for grouped projects */}
        {project.isGroup && project.subProjects && project.subProjects.length > 0 && (
          <div className="mb-4">
            <button
              onClick={() => setShowSubProjects(!showSubProjects)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)] text-sm font-medium text-[var(--fg-secondary)] hover:bg-[var(--border)] hover:text-[var(--fg-primary)] transition-colors"
              aria-expanded={showSubProjects}
            >
              <span>{project.subProjects.length} sub-projects</span>
              <ChevronRight className={`h-4 w-4 transition-transform ${showSubProjects ? 'rotate-90' : ''}`} aria-hidden="true" />
            </button>
            {showSubProjects && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-3 space-y-2 pl-4 border-l border-[var(--border)]"
              >
                {project.subProjects.map((sub) => (
                  <li key={sub.name} className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                    <a href={sub.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors">
                      <span className="text-[var(--accent)] font-mono" aria-hidden="true">▸</span>
                      <strong>{sub.name}</strong>
                      <span className="text-[var(--fg-muted)]">— {sub.description}</span>
                      <GitBranch className="h-3.5 w-3.5 ml-auto" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </div>
        )}

        {/* Key contribution */}
        <details className="group">
          <summary className="cursor-pointer flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors select-none">
            <span>Key contribution</span>
            <svg className="h-4 w-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <ul className="mt-3 space-y-1.5 pl-4 border-l border-[var(--border)]">
            {project.myContributions.slice(0, 3).map((contrib) => (
              <li key={contrib} className="text-sm text-[var(--fg-secondary)] leading-relaxed relative">
                <span className="absolute -left-3 top-1 h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {contrib}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </motion.article>
  );
}