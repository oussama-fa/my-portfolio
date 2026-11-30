export interface TimelineEntry {
  date: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
  projects?: string[];
  type: 'education' | 'experience';
}

export const timeline: TimelineEntry[] = [
  {
    date: 'Oct 2024 – Present',
    title: 'Software Engineering Program',
    organization: '1337 Khouribga (42 Network)',
    description: 'Peer-to-peer, project-based curriculum covering systems programming, computer graphics, networking, algorithms, and software architecture. No teachers, no lectures — learning through building.',
    highlights: [
      'C/C++: Memory management, pointers, data structures, STL',
      'Graphics: Raycasting (cub3d), 2D game engine (so_long), MiniLibX',
      'Systems: Unix shell (minishell), process management, signals',
      'Concurrency: pthreads (philosophers), synchronization, deadlock prevention',
      'Networking: IRC server (C++98), TCP/IP, non-blocking I/O, poll()/select()',
      'DevOps: Docker, Docker Compose, Nginx, MariaDB, TLS (inception)',
      'Full Stack: TypeScript, React, Node.js, WebSockets, PostgreSQL (ft_transcendence)',
      'Go: Concurrency patterns, backend tools (Zone01 Pool)'
    ],
    projects: ['ft_transcendence', 'cub3d', 'irc', 'minishell', 'inception', 'philosophers', 'so_long', 'push_swap', 'pipex', 'get_next_line', 'ft_printf', 'libft', 'Cpp00–Cpp09'],
    type: 'education',
  },
  {
    date: 'Feb 2024',
    title: 'Golang Engineering Pool (4 weeks)',
    organization: 'Zone01 Oujda',
    description: 'Intensive selection program focused on Go (Golang). Delivered multiple backend tools emphasizing concurrency (goroutines), efficient data structures, and robust server-side logic under evaluation conditions.',
    highlights: [
      'Go fundamentals: syntax, types, interfaces, error handling',
      'Concurrency: goroutines, channels, select, sync primitives',
      'Backend: HTTP servers, JSON APIs, database interaction',
      'Algorithms & data structures in Go',
      'Code review and collaborative development practices'
    ],
    projects: ['Quad', 'Zone01 exercises'],
    type: 'experience',
  },
  {
    date: '2023 – 2024',
    title: 'Faculty of Economic and Social Sciences',
    organization: 'Université Sidi Mohammed Ben Abdellah, Fès',
    description: 'Academic foundation in economics and social sciences. Developed analytical thinking, research methodology, and written communication skills.',
    highlights: [
      'Economic theory and quantitative analysis',
      'Research methodology and data interpretation',
      'Academic writing and presentation skills',
      'Transition to computer science self-study'
    ],
    type: 'education',
  },
  {
    date: '2022',
    title: 'First Steps in Programming',
    organization: 'Self-Directed Learning',
    description: 'Beginning of programming journey — learning C, algorithms, and data structures through self-study and early 42 piscine preparation.',
    highlights: [
      'C fundamentals: variables, control flow, functions',
      'Basic algorithms: sorting, searching, recursion',
      'Data structures: arrays, linked lists, stacks',
      'Problem-solving mindset and debugging skills'
    ],
    type: 'experience',
  },
];