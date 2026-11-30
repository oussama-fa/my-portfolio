'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects, projectCategories } from '@/lib/data/projects';
import { ProjectCard } from './ProjectCard';
import { cn } from '@/lib/utils';

export function ProjectFilter() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const featuredProjects = useMemo(() => {
    return filteredProjects.filter(p => p.featured);
  }, [filteredProjects]);

  const otherProjects = useMemo(() => {
    return filteredProjects.filter(p => !p.featured);
  }, [filteredProjects]);

  return (
    <section id="projects" className="py-20 px-4" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <h2 id="projects-heading" className="font-heading text-4xl md:text-5xl font-semibold text-[var(--fg-primary)] text-balance mb-4">
            Selected Work
          </h2>
          <p className="text-[var(--fg-secondary)] text-lg max-w-2xl">
            A curated selection of projects spanning systems programming, graphics, networking, and full-stack development.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Project categories">
          {projectCategories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`panel-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]',
                activeCategory === cat.id
                  ? 'bg-[var(--accent)] text-[var(--bg-primary)] shadow-[0_4px_16px_rgba(6,182,212,0.3)]'
                  : 'bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--border)]'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured Projects Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="tabpanel"
            id={`panel-${activeCategory}`}
            aria-label={`${activeCategory} projects`}
          >
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
            {otherProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index + featuredProjects.length} />
            ))}
            {filteredProjects.length === 0 && (
              <div className="col-span-full text-center py-12 text-[var(--fg-muted)]">
                No projects in this category.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}