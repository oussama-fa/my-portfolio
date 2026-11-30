export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: 'fullstack' | 'systems' | 'graphics' | 'network' | 'devops';
  stack: string[];
  myContributions: string[];
  whatILearned: string[];
  githubUrl: string;
  demoUrl?: string;
  videoUrl?: string;
  thumbnail: string;
  featured: boolean;
  isGroup?: boolean;
  subProjects?: { name: string; description: string; githubUrl: string }[];
}

export const projects: Project[] = [
  {
    id: 'ft_transcendence',
    name: 'ft_transcendence',
    description: 'Full-stack multiplayer web app with real-time Pong, authentication, and tournaments — 42 Network capstone.',
    longDescription: 'A comprehensive full-stack web application built as the 42 Network capstone project (team of 5). Features real-time multiplayer Pong with WebSocket communication, user authentication with OAuth2 (42 Intra), tournament bracket system, friend system with online status, and a complete Docker multi-container deployment. My contributions: WebSocket architecture for real-time game state sync, JWT/OAuth2 authentication, tournament bracket logic, Docker orchestration, user profiles and presence system.',
    category: 'fullstack',
    stack: ['TypeScript', 'React', 'Node.js', 'Express.js', 'PostgreSQL', 'Docker', 'WebSockets'],
    myContributions: [
      'Real-time WebSocket architecture for multiplayer game state synchronization',
      'Authentication system with JWT and OAuth2 (42 Intra)',
      'Tournament bracket logic and matchmaking algorithm',
      'Docker multi-container orchestration (frontend, backend, database)',
      'User profiles, friend system, and online presence'
    ],
    whatILearned: [
      'Scaling WebSocket connections and handling race conditions in real-time state',
      'Docker networking and service discovery',
      'OAuth2 flows and JWT token management',
      'PostgreSQL schema design for relational game data'
    ],
    githubUrl: 'https://github.com/oussama-fa/ft_transcendence',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/ft_transcendence-thumb.svg',
    featured: true,
  },
  {
    id: 'inception',
    name: 'inception',
    description: 'Secure multi-container infrastructure with Docker, Nginx TLS, MariaDB, and WordPress — single-command deployment.',
    longDescription: 'A complete containerized infrastructure deployed with a single command (make up). Features Nginx reverse proxy with TLS termination, MariaDB database with persistent volumes, WordPress site, service dependencies, health checks, and secrets management via .env. All services isolated in a private Docker network. Deep dive into Docker internals: PID 1 handling, service orchestration, Dockerfile best practices, docker-compose service dependencies, and production-ready container security.',
    category: 'devops',
    stack: ['Docker', 'Docker Compose', 'Nginx', 'MariaDB', 'WordPress', 'OpenSSL'],
    myContributions: [
      'Multi-container Docker Compose architecture',
      'Nginx TLS termination with self-signed certificates',
      'Persistent volumes for database and WordPress uploads',
      'Service dependency ordering and health checks',
      'Secrets management via .env (no secrets in repo)'
    ],
    whatILearned: [
      'Docker networking: private networks, service discovery',
      'Nginx configuration: reverse proxy, SSL, virtual hosts',
      'Volume persistence and backup strategies',
      'Infrastructure as code with Make and Docker Compose',
      'PID 1 handling in containers, signal forwarding'
    ],
    githubUrl: 'https://github.com/oussama-fa/inception_42',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/inception-thumb.svg',
    featured: true,
  },
  {
    id: 'irc',
    name: 'irc',
    description: 'RFC 1459 compliant IRC server in C++98 with non-blocking I/O and channel management.',
    longDescription: 'A fully functional IRC server implementing the IRC protocol (RFC 1459). Handles multiple concurrent clients using non-blocking I/O with poll()/select(). Features channel management (join, part, modes, operators), user authentication (PASS, NICK, USER), message broadcasting (PRIVMSG, NOTICE), and server operators. Built during the C++ modules curriculum, applying STL containers and C++98 constraints.',
    category: 'network',
    stack: ['C++98', 'TCP Sockets', 'poll()', 'select()', 'Make', 'STL'],
    myContributions: [
      'RFC 1459 compliant message parsing and validation',
      'Non-blocking I/O with poll()/select() for concurrent clients',
      'Channel management: join, part, modes, operator privileges',
      'User authentication and registration flow',
      'Message broadcasting: PRIVMSG, NOTICE, JOIN, PART, QUIT'
    ],
    whatILearned: [
      'Non-blocking socket patterns and event-driven architecture',
      'Protocol state machine design and implementation',
      'C++98 constraints: manual memory management without RAII',
      'Concurrency patterns without modern C++ threading',
      'STL containers (vector, map, set) for server state'
    ],
    githubUrl: 'https://github.com/oussama-fa/irc_42',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/irc-thumb.svg',
    featured: true,
  },
  {
    id: 'minishell',
    name: 'minishell',
    description: 'Unix shell implementation in C with pipelines, redirections, heredoc, and signal handling.',
    longDescription: 'A fully functional Unix-like shell supporting pipelines (|), input/output redirections (<, >, >>), heredoc (<<), environment variable expansion ($VAR, $?), and builtins (cd, echo, pwd, export, unset, exit). Implements proper signal handling for SIGINT and SIGQUIT with custom handlers. Deep dive into kernel syscalls: fork(), execve(), dup2(), pipe(), waitpid() — the foundation of process management in Unix.',
    category: 'systems',
    stack: ['C', 'POSIX Signals', 'readline', 'Make'],
    myContributions: [
      'Pipeline execution with pipe/fork/dup2 chaining',
      'Redirection parsing and file descriptor manipulation',
      'Heredoc implementation with delimiter handling',
      'Environment expansion: $VAR, $?, nested variables',
      'Signal handling: SIGINT, SIGQUIT with custom behavior'
    ],
    whatILearned: [
      'Process management: fork, exec, wait, pipe mechanics',
      'File descriptor duplication and redirection internals',
      'Signal-safe programming and reentrancy concerns',
      'Parser design for shell grammar and quoting rules',
      'Kernel syscalls: fork, execve, dup2, pipe, waitpid'
    ],
    githubUrl: 'https://github.com/oussama-fa/minishell_42',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/minishell-thumb.svg',
    featured: true,
  },
  {
    id: 'cub3d',
    name: 'cub3d',
    description: 'Raycasting 3D engine in C using MiniLibX — Wolfenstein-style renderer from scratch.',
    longDescription: 'A complete raycasting engine implementing the Digital Differential Analyzer (DDA) algorithm for grid traversal. Features textured walls, floor/ceiling rendering, player movement with collision detection, minimap, and map parsing from .cub files. Built entirely in C with MiniLibX (X11) — no game engines, no frameworks. One of two game projects demonstrating graphics programming from first principles.',
    category: 'graphics',
    stack: ['C', 'MiniLibX', 'X11', 'Make'],
    myContributions: [
      'DDA raycasting algorithm for grid traversal',
      'Texture mapping with XPM format support',
      'Floor and ceiling casting with perspective correction',
      'Player physics: movement, rotation, collision detection',
      'Minimap rendering and map parsing (.cub format)'
    ],
    whatILearned: [
      'Digital Differential Analyzer algorithm and fixed-point arithmetic',
      'X11 event loop and image buffer manipulation',
      'Texture coordinate calculation and perspective correction',
      'Performance optimization for real-time rendering'
    ],
    githubUrl: 'https://github.com/oussama-fa/cub3d_42',
    demoUrl: undefined,
    videoUrl: '/videos/Cub3d_gameplay.mp4',
    thumbnail: '/images/projects/cub3d-thumb.svg',
    featured: true,
  },
  {
    id: 'core_42_curriculum',
    name: '42 Common Core: libft → ft_printf → get_next_line → push_swap → pipex → philosophers',
    description: 'Core curriculum projects building systems programming mastery from library foundations to concurrency.',
    longDescription: 'The 42 common core curriculum progressively builds systems programming expertise. <strong>libft</strong>: custom C library reimplementing 40+ standard functions (memory, string, list operations) — foundation of all C work. <strong>ft_printf</strong>: variadic function implementation mimicking printf with format parsing. <strong>get_next_line</strong>: reading lines from file descriptors using read() syscall, mastering buffer management and memory safety. <strong>push_swap</strong>: sorting algorithm using two stacks with constrained operations, implementing chunk-based partitioning for optimization. <strong>pipex</strong>: replicating shell pipe behavior with fork(), execve(), dup2() — direct application of process management. <strong>philosophers</strong>: dining philosophers problem with pthreads, mutex ordering for deadlock prevention, and microsecond-precise timing. Together these projects build a complete foundation in C, memory management, file I/O, process control, and concurrency.',
    category: 'systems',
    stack: ['C', 'Memory Management', 'File I/O', 'Process Control', 'Concurrency', 'Algorithms', 'Make'],
    myContributions: [
      'libft: 40+ standard C functions reimplemented (memory, string, list)',
      'ft_printf: variadic functions, format specifier parsing',
      'get_next_line: read() syscall, buffer management, multi-FD support',
      'push_swap: two-stack sorting with chunk-based partitioning',
      'pipex: fork/execve/dup2 pipe replication, here_doc bonus',
      'philosophers: pthreads, mutex ordering, precise timing'
    ],
    whatILearned: [
      'C memory layout, pointer arithmetic, manual memory management',
      'File descriptor operations, read/write syscalls, buffer management',
      'Process creation: fork, execve, waitpid, pipe mechanics',
      'Thread synchronization: mutex, deadlock prevention, timing',
      'Algorithmic optimization with constrained instruction sets'
    ],
    githubUrl: 'https://github.com/oussama-fa/libft_42',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/core_42-thumb.svg',
    featured: true,
    isGroup: true,
    subProjects: [
      { name: 'libft', description: 'Custom C library — 40+ standard functions (memory, string, list, I/O)', githubUrl: 'https://github.com/oussama-fa/libft_42' },
      { name: 'ft_printf', description: 'printf reimplementation — variadic functions, format parsing', githubUrl: 'https://github.com/oussama-fa/ft_printf_42' },
      { name: 'get_next_line', description: 'Line reading from FD — read() syscall, buffer management', githubUrl: 'https://github.com/oussama-fa/get_next_line_42' },
      { name: 'push_swap', description: 'Two-stack sorting algorithm — chunk-based partitioning', githubUrl: 'https://github.com/oussama-fa/push_swap_42' },
      { name: 'pipex', description: 'Shell pipe replication — fork, execve, dup2', githubUrl: 'https://github.com/oussama-fa/pipex_42' },
      { name: 'philosophers', description: 'Dining philosophers — pthreads, mutex ordering, precise timing', githubUrl: 'https://github.com/oussama-fa/philosophers_42' },
    ],
  },
  {
    id: 'cpp_modules',
    name: 'C++ Modules: Cpp00–Cpp09',
    description: 'Progressive C++ mastery from OOP basics through STL — 10 modules covering classes, inheritance, polymorphism, exceptions, templates, and STL.',
    longDescription: 'The 42 C++ modules build Object-Oriented Programming mastery incrementally. <strong>Cpp00</strong>: classes, encapsulation, constructors/destructors, std::string basics. <strong>Cpp01</strong>: pointers, references, dynamic memory (new/delete), file I/O with fstreams. <strong>Cpp02</strong>: fixed-point arithmetic class with operator overloading and bit manipulation. <strong>Cpp03</strong>: inheritance, protected access, constructor chaining, virtual functions introduction. <strong>Cpp04</strong>: pure virtual functions, abstract classes, dynamic dispatch via vtables. <strong>Cpp05</strong>: exception handling (try/catch/throw), RAII, std::exception hierarchy. <strong>Cpp06</strong>: four C++ casts (static/dynamic/const/reinterpret)_cast, RTTI. <strong>Cpp07</strong>: function/class templates, specialization, generic programming foundations. <strong>Cpp08</strong>: STL containers (vector, list, map, set), iterators, container adapters. <strong>Cpp09</strong>: STL algorithms (sort, find, transform), functors, complexity guarantees. Each module builds on the previous, culminating in full STL proficiency.',
    category: 'systems',
    stack: ['C++98', 'OOP', 'Inheritance', 'Polymorphism', 'Exceptions', 'Templates', 'STL', 'Make'],
    myContributions: [
      'Cpp00: Class design, encapsulation, member functions',
      'Cpp01: Memory management (new/delete), references, fstreams',
      'Cpp02: Fixed-point class, operator overloading, bit manipulation',
      'Cpp03: Inheritance hierarchies, protected access, virtual functions',
      'Cpp04: Abstract classes, pure virtual, dynamic dispatch, vtables',
      'Cpp05: Exception handling, RAII, custom exception classes',
      'Cpp06: Four C++ casts, RTTI, type safety',
      'Cpp07: Templates, specialization, generic programming',
      'Cpp08: STL containers (vector, list, map, set), iterators',
      'Cpp09: STL algorithms (sort, find, transform), functors, complexity'
    ],
    whatILearned: [
      'C++ object model: construction/destruction, vtables, memory layout',
      'Polymorphism costs and benefits, virtual destructor necessity',
      'RAII: resource acquisition in constructors, release in destructors',
      'Template metaprogramming: compile-time code generation',
      'STL: container selection, iterator invalidation, algorithm generality'
    ],
    githubUrl: 'https://github.com/oussama-fa/Cpp00_42',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/cpp_modules-thumb.svg',
    featured: true,
    isGroup: true,
    subProjects: [
      { name: 'Cpp00', description: 'OOP basics — classes, encapsulation, constructors', githubUrl: 'https://github.com/oussama-fa/Cpp00_42' },
      { name: 'Cpp01', description: 'Pointers, references, new/delete, file I/O', githubUrl: 'https://github.com/oussama-fa/Cpp01_42' },
      { name: 'Cpp02', description: 'Fixed-point arithmetic, operator overloading', githubUrl: 'https://github.com/oussama-fa/Cpp02_42' },
      { name: 'Cpp03', description: 'Inheritance, protected, virtual functions', githubUrl: 'https://github.com/oussama-fa/Cpp03_42' },
      { name: 'Cpp04', description: 'Polymorphism, abstract classes, vtables', githubUrl: 'https://github.com/oussama-fa/Cpp04_42' },
      { name: 'Cpp05', description: 'Exceptions, RAII, std::exception', githubUrl: 'https://github.com/oussama-fa/Cpp05_42' },
      { name: 'Cpp06', description: 'C++ casts, RTTI, type safety', githubUrl: 'https://github.com/oussama-fa/Cpp06_42' },
      { name: 'Cpp07', description: 'Templates, specialization, generic programming', githubUrl: 'https://github.com/oussama-fa/Cpp07_42' },
      { name: 'Cpp08', description: 'STL containers, iterators, adapters', githubUrl: 'https://github.com/oussama-fa/Cpp08_42' },
      { name: 'Cpp09', description: 'STL algorithms, functors, complexity', githubUrl: 'https://github.com/oussama-fa/Cpp09_42' },
    ],
  },
  {
    id: 'so_long',
    name: 'so_long',
    description: '2D tile-based game in C with MiniLibX — sprites, collectibles, map validation, and win/lose conditions.',
    longDescription: 'A complete 2D top-down game featuring tile-based movement, animated sprites, collectible items, map parsing (.ber format) with validation (walls, valid path, required elements), win/lose conditions, and enemy patrol paths (bonus). Built with MiniLibX event loop and double-buffered rendering. The second game project demonstrating 2D graphics programming.',
    category: 'graphics',
    stack: ['C', 'MiniLibX', 'X11', 'Make'],
    myContributions: [
      'Tile-based movement with collision detection',
      'Sprite animation and double-buffered rendering',
      'Map parsing and validation (.ber format)',
      'Collectible system and win/lose conditions',
      'Enemy AI: patrol paths (bonus)'
    ],
    whatILearned: [
      'Game loop architecture with fixed timestep',
      'X11 image buffer manipulation and blitting',
      'Map validation algorithms (flood fill for path checking)',
      'Sprite sheet handling and animation timing'
    ],
    githubUrl: 'https://github.com/oussama-fa/so_long_42',
    demoUrl: undefined,
    videoUrl: '/videos/So_long_gameplay.mp4',
    thumbnail: '/images/projects/so_long-thumb.svg',
    featured: false,
  },
  {
    id: 'tic_tac_toe',
    name: 'Tic-Tac-Toe',
    description: 'Learning React, Tailwind CSS, and dark/light mode — interactive game with modern frontend stack.',
    longDescription: 'A Tic-Tac-Toe game built to learn React fundamentals, Tailwind CSS utility-first styling, and theme switching (dark/light mode) with localStorage persistence. Features game state management, win detection, restart functionality, and responsive design.',
    category: 'fullstack',
    stack: ['React', 'Tailwind CSS', 'JavaScript', 'localStorage'],
    myContributions: [
      'Game logic: board state, turn management, win detection',
      'Tailwind CSS styling with responsive design',
      'Dark/light mode toggle with localStorage persistence',
      'Component-based architecture with React hooks'
    ],
    whatILearned: [
      'React state management with useState/useEffect',
      'Tailwind CSS utility classes and responsive design',
      'Theme switching and localStorage integration',
      'Event handling and conditional rendering'
    ],
    githubUrl: 'https://github.com/oussama-fa/Tic-Tac-Toe',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/tic_tac_toe-thumb.svg',
    featured: false,
  },
  {
    id: 'netpractice',
    name: 'Netpractice',
    description: 'Network configuration exercises — OSI model, TCP/IP, subnetting, bridging, and routing.',
    longDescription: 'A series of network configuration challenges covering the OSI model layers, TCP/IP protocol suite, IP addressing and subnetting (CIDR/VLSM), bridge and router configuration, routing tables, and network troubleshooting. Practical hands-on exercises to master networking fundamentals.',
    category: 'network',
    stack: ['Networking', 'TCP/IP', 'Subnetting', 'Routing', 'Bridging'],
    myContributions: [
      'OSI 7-layer model understanding and application',
      'IPv4 addressing, CIDR notation, VLSM subnetting',
      'Bridge configuration and spanning tree concepts',
      'Static and dynamic routing (RIP, OSPF basics)',
      'Network troubleshooting with ping, traceroute, netstat'
    ],
    whatILearned: [
      'OSI model layer responsibilities and encapsulation',
      'Subnet calculation: network/broadcast addresses, usable hosts',
      'Router vs bridge: layer 2 vs layer 3 forwarding',
      'Routing table structure and longest prefix match',
      'Practical network debugging and verification'
    ],
    githubUrl: 'https://github.com/oussama-fa/Netpractice',
    demoUrl: undefined,
    videoUrl: undefined,
    thumbnail: '/images/projects/netpractice-thumb.svg',
    featured: false,
  },
];

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'systems', label: 'Systems' },
  { id: 'graphics', label: 'Graphics' },
  { id: 'network', label: 'Network' },
  { id: 'devops', label: 'DevOps' },
] as const;