'use client';

import { motion } from 'motion/react';
import { deepDives, deepDiveCategories } from '@/lib/data/deepDives';
import { DeepDiveCard } from './DeepDiveCard';
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';

export function DeepDivesSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredDeepDives = useMemo(() => {
    if (activeCategory === 'all') return deepDives;
    const projectCategoryMap: Record<string, string> = {
      cub3d: 'graphics',
      philosophers: 'systems',
      minishell: 'systems',
      irc: 'network',
      inception: 'devops',
      ft_transcendence: 'fullstack',
      push_swap: 'systems',
    };
    return deepDives.filter(d => projectCategoryMap[d.projectId] === activeCategory);
  }, [activeCategory]);

  return (
    <section id="deep-dives" className="py-24 px-4" aria-labelledby="deep-dives-heading">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-4 text-[var(--accent)] font-mono text-sm">
            <span className="relative px-2">04</span>
            <span className="relative px-2">Deep Dives</span>
          </div>
          <h2 id="deep-dives-heading" className="font-heading text-4xl md:text-5xl font-semibold text-[var(--fg-primary)] text-balance mb-4">
            Under the Hood
          </h2>
          <p className="text-[var(--fg-secondary)] text-lg max-w-2xl">
            Technical deep dives into the algorithms, systems, and implementations behind the projects.
            Each section breaks down the core concept and key implementation details.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Deep dive categories">
          {deepDiveCategories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`dd-panel-${cat.id}`}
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

        {/* Deep Dive Cards */}
        <div className="space-y-4" role="tabpanel" id={`dd-panel-${activeCategory}`} aria-label={`${activeCategory} deep dives`}>
          {filteredDeepDives.map((deepDive, index) => (
            <DeepDiveCard key={deepDive.id} deepDive={deepDive} index={index} />
          ))}
          {filteredDeepDives.length === 0 && (
            <div className="text-center py-12 text-[var(--fg-muted)]">
              No deep dives in this category.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}