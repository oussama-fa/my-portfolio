export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  proficiency: 'advanced' | 'intermediate' | 'learning';
  evidence: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Systems & Languages',
    skills: [
      {
        name: 'C',
        proficiency: 'advanced',
        evidence: ['libft', 'ft_printf', 'get_next_line', 'minishell', 'cub3d', 'so_long', 'philosophers', 'push_swap']
      },
      {
        name: 'C++',
        proficiency: 'advanced',
        evidence: ['Cpp00–Cpp09 modules', 'irc server (C++98)']
      },
      {
        name: 'Go',
        proficiency: 'intermediate',
        evidence: ['Zone01 Pool (4 weeks)', 'Quad (OpenGL)']
      },
      {
        name: 'Rust',
        proficiency: 'learning',
        evidence: ['Personal exploration']
      },
      {
        name: 'Python',
        proficiency: 'intermediate',
        evidence: ['Scripting', 'automation']
      },
      {
        name: 'Bash',
        proficiency: 'advanced',
        evidence: ['Daily driver', 'build scripts']
      },
    ],
  },
  {
    category: 'Web & Full Stack',
    skills: [
      {
        name: 'TypeScript',
        proficiency: 'advanced',
        evidence: ['ft_transcendence', 'SellerFlow (proposal)']
      },
      {
        name: 'React',
        proficiency: 'advanced',
        evidence: ['ft_transcendence', 'Tic-Tac-Toe', 'TODO-list']
      },
      {
        name: 'Next.js (App Router)',
        proficiency: 'advanced',
        evidence: ['SellerFlow proposal stack', 'This portfolio']
      },
      {
        name: 'Node.js / Express.js',
        proficiency: 'intermediate',
        evidence: ['ft_transcendence backend']
      },
      {
        name: 'NestJS',
        proficiency: 'intermediate',
        evidence: ['SellerFlow proposal stack']
      },
      {
        name: 'REST APIs / WebSockets',
        proficiency: 'advanced',
        evidence: ['ft_transcendence real-time']
      },
      {
        name: 'PostgreSQL / TypeORM',
        proficiency: 'intermediate',
        evidence: ['SellerFlow proposal', 'inception']
      },
    ],
  },
  {
    category: 'Graphics & Game Dev',
    skills: [
      {
        name: 'MiniLibX (X11)',
        proficiency: 'advanced',
        evidence: ['cub3d (raycasting)', 'so_long (2D)']
      },
      {
        name: 'OpenGL',
        proficiency: 'learning',
        evidence: ['Quad (Go)']
      },
      {
        name: 'Raycasting / DDA',
        proficiency: 'advanced',
        evidence: ['cub3d implementation']
      },
      {
        name: 'Game Loops / Input',
        proficiency: 'intermediate',
        evidence: ['so_long', 'Quad']
      },
    ],
  },
  {
    category: 'DevOps & Infrastructure',
    skills: [
      {
        name: 'Docker / Docker Compose',
        proficiency: 'advanced',
        evidence: ['inception', 'SellerFlow proposal']
      },
      {
        name: 'Nginx (reverse proxy, TLS)',
        proficiency: 'intermediate',
        evidence: ['inception', 'SellerFlow proposal']
      },
      {
        name: 'Linux / Unix Systems',
        proficiency: 'advanced',
        evidence: ['Daily driver', 'minishell', '42 curriculum']
      },
      {
        name: 'Git / GitHub Actions',
        proficiency: 'intermediate',
        evidence: ['All projects']
      },
      {
        name: 'HashiCorp Vault',
        proficiency: 'learning',
        evidence: ['SellerFlow proposal']
      },
      {
        name: 'ModSecurity / WAF',
        proficiency: 'learning',
        evidence: ['SellerFlow proposal']
      },
    ],
  },
  {
    category: 'Core CS',
    skills: [
      {
        name: 'Concurrency (pthreads, goroutines)',
        proficiency: 'advanced',
        evidence: ['philosophers', 'Zone01 Pool']
      },
      {
        name: 'Memory Management',
        proficiency: 'advanced',
        evidence: ['All C/C++ projects']
      },
      {
        name: 'Network Programming (TCP/IP, sockets)',
        proficiency: 'advanced',
        evidence: ['irc', 'ft_transcendence']
      },
      {
        name: 'Process Management (fork, exec, signals)',
        proficiency: 'advanced',
        evidence: ['minishell', 'pipex']
      },
      {
        name: 'Data Structures & Algorithms',
        proficiency: 'advanced',
        evidence: ['push_swap', 'libft', '42 curriculum']
      },
    ],
  },
];

export const proficiencyStyles = {
  advanced: 'bg-[var(--accent-subtle)] text-[var(--accent)] border-[var(--accent)]',
  intermediate: 'bg-[var(--accent-subtle)] text-[var(--fg-secondary)] border-transparent',
  learning: 'bg-[var(--bg-tertiary)] text-[var(--fg-muted)] border-transparent',
};