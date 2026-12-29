export interface DeepDive {
  id: string;
  title: string;
  projectId: string;
  projectName: string;
  concept: string;
  explanation: string[];
  githubUrl: string;
}

export const deepDives: DeepDive[] = [
  {
    id: 'ft-transcendence-websocket',
    title: 'WebSocket Real-Time Architecture',
    projectId: 'ft_transcendence',
    projectName: 'ft_transcendence',
    concept: 'WebSockets provide full-duplex communication for real-time multiplayer. Connection lifecycle, room-based messaging, and reconnection strategy are critical for a smooth player experience.',
    explanation: [
      'Room pattern: Map<roomId, Set<WebSocket>> for O(1) broadcast',
      'Server broadcasts opponent moves to all room members except sender',
      'Client reconnection uses exponential backoff (1s, 2s, 4s... max 30s)',
      'Message types: join, leave, move, state, sync for game lifecycle',
      'Heartbeat (ping/pong) detects stale connections'
    ],
    githubUrl: 'https://github.com/oussama-fa/ft_transcendence',
  },
  {
    id: 'inception-docker',
    title: 'Docker Multi-Container Orchestration',
    projectId: 'inception',
    projectName: 'inception',
    concept: 'Docker Compose declares multi-service applications. Services communicate over a private network; dependencies, health checks, and volumes ensure correct startup order and data persistence. PID 1 handling and signal forwarding are critical for graceful shutdown.',
    explanation: [
      'depends_on with condition: service_healthy enforces startup order',
      'Health checks (mysqladmin ping) verify DB readiness before WP starts',
      'Named volumes (wp_data, db_data) persist data across container restarts',
      'Private bridge network isolates services; only Nginx exposes port 443',
      'TLS termination at Nginx — internal traffic stays HTTP',
      'Single deploy: make up (runs docker compose up -d --build)',
      'PID 1 in containers: use dumb-init or custom entrypoint to reap zombies and forward signals'
    ],
    githubUrl: 'https://github.com/oussama-fa/inception_42',
  },
  {
    id: 'irc-protocol',
    title: 'IRC Protocol & Non-Blocking I/O',
    projectId: 'irc',
    projectName: 'irc',
    concept: 'IRC (RFC 1459) uses line-based messaging over TCP. A single-threaded server handles hundreds of clients using poll()/select() to multiplex I/O, parsing commands and managing channel state machines. Built in C++98 with STL containers.',
    explanation: [
      'poll() monitors multiple file descriptors for readiness (read/write/error)',
      'Server socket in fds[0] — new connections accepted when POLLIN',
      'Client sockets: read data, parse line-by-line (\\r\\n terminated)',
      'Message parser handles prefix, command, params, and trailing (with spaces)',
      'Channel state machine tracks modes (+t, +k, +l, +i), operators, bans',
      'STL containers: std::map for channels, std::vector for pollfd, std::set for user lists'
    ],
    githubUrl: 'https://github.com/oussama-fa/ft_Irc_42',
  },
  {
    id: 'minishell-syscalls',
    title: 'Unix Shell Pipeline Execution & Kernel Syscalls',
    projectId: 'minishell',
    projectName: 'minishell',
    concept: 'Pipelines chain processes by connecting stdout of each command to stdin of the next via pipe(). Each command runs in a child process; the parent waits for all and collects exit codes. Core syscalls: fork(), execve(), dup2(), pipe(), waitpid().',
    explanation: [
      'Create all pipes before forking to avoid race conditions',
      'Each child dups the appropriate pipe ends to stdin/stdout',
      'Close ALL pipe fds in each child after dup2 to prevent leaks',
      'Parent closes all pipes then waits for all children in order',
      'Exit code of last command becomes shell exit status ($?)',
      'Core syscalls: fork(), execve(), dup2(), pipe(), waitpid(), close()',
      'Signal handling: SIGINT/SIGQUIT with custom handlers for interactive vs child processes'
    ],
    githubUrl: 'https://github.com/oussama-fa/minishell_42',
  },
  {
    id: 'raycasting-dda',
    title: 'Raycasting & DDA Algorithm',
    projectId: 'cub3d',
    projectName: 'cub3d',
    concept: 'The Digital Differential Analyzer (DDA) steps through the map grid one cell at a time, calculating distance to the next vertical/horizontal grid line to find wall intersections.',
    explanation: [
      'DDA increments sideDist by deltaDist each step, moving to the next grid line',
      'The shorter sideDist determines which axis we step on (X or Y)',
      'When a wall is hit (worldMap value = 1), we calculate the exact intersection point',
      'Texture coordinate (texX) is derived from the fractional part of wallX',
      'Performance: processes ~2M rays/frame at 1920×1080 for 60fps rendering'
    ],
    githubUrl: 'https://github.com/oussama-fa/cub3d_42',
  },
  {
    id: 'minilibx-pipeline',
    title: 'MiniLibX Graphics Pipeline',
    projectId: 'cub3d',
    projectName: 'cub3d / so_long',
    concept: 'MiniLibX wraps X11 to provide a minimal graphics API. Understanding its event loop, image buffer, and rendering pipeline is key to building performant 2D/3D graphics in C.',
    explanation: [
      'mlx_new_image creates an X11 pixmap (off-screen buffer)',
      'mlx_get_data_addr gives direct access to pixel memory for fast writes',
      'put_pixel writes 32-bit color values with bounds checking',
      'mlx_put_image_to_window blits the buffer to the window (hardware accelerated)',
      'mlx_loop_hook registers a callback running every frame — the game loop'
    ],
    githubUrl: 'https://github.com/oussama-fa/cub3d_42',
  },
  {
    id: 'mutex-concurrency',
    title: 'Mutex-Based Concurrency (Dining Philosophers)',
    projectId: 'philosophers',
    projectName: 'philosophers',
    concept: 'The dining philosophers problem demonstrates deadlock prevention through resource ordering. Each philosopher needs two forks (mutexes); acquiring them in a consistent global order eliminates circular wait.',
    explanation: [
      'Mutex ordering (always lock lower address first) breaks circular wait condition',
      'precise_sleep uses gettimeofday for microsecond accuracy instead of usleep alone',
      'Death monitoring runs during sleep to detect starvation promptly',
      'Print status uses a dedicated mutex to prevent interleaved output',
      'Zero deadlocks verified through stress testing with 200+ philosophers'
    ],
    githubUrl: 'https://github.com/oussama-fa/philosophers_42',
  },
  {
    id: 'cpp-modules',
    title: 'C++ Modules Progression (Cpp00–Cpp09)',
    projectId: 'cpp09',
    projectName: 'C++ Modules',
    concept: 'The 42 C++ modules progressively build OOP mastery: Cpp00 (classes/encapsulation) → Cpp01 (pointers/references/memory) → Cpp02 (fixed-point/operator overloading) → Cpp03 (inheritance) → Cpp04 (polymorphism/abstract) → Cpp05 (exceptions/RAII) → Cpp06 (casts) → Cpp07 (templates) → Cpp08 (STL containers) → Cpp09 (STL algorithms). Each module builds on the previous.',
    explanation: [
      'Cpp00: Class basics, encapsulation, constructors/destructors',
      'Cpp01: Memory management (new/delete), references, file I/O',
      'Cpp02: Fixed-point arithmetic, operator overloading, bit manipulation',
      'Cpp03: Inheritance, protected access, constructor chaining',
      'Cpp04: Pure virtual functions, abstract classes, dynamic dispatch (vtable)',
      'Cpp05: Exception handling (try/catch/throw), RAII, std::exception hierarchy',
      'Cpp06: Four C++ casts (static/dynamic/const/reinterpret)_cast, RTTI',
      'Cpp07: Function/class templates, specialization, generic programming',
      'Cpp08: STL containers (vector, list, map, set), iterators, adapters',
      'Cpp09: STL algorithms (sort, find, transform), functors, complexity guarantees'
    ],
    githubUrl: 'https://github.com/oussama-fa/Cpp09_42',
  },
  {
    id: 'push-swap-algo',
    title: 'Push_Swap Sorting Algorithm',
    projectId: 'push_swap',
    projectName: 'push_swap',
    concept: 'Sorting with two stacks and a limited instruction set (sa, sb, ss, pa, pb, ra, rb, rr, rra, rrb, rrr). Uses chunk-based partitioning for large datasets (100-500 numbers) and hardcoded optimal solutions for small sets (3, 5 elements). Rotation optimization (rr, rrr) combines operations.',
    explanation: [
      'Chunk-based partitioning: divide sorted indices into chunks, push to stack B',
      'Rotation optimization: rr/rrr combine rotations of both stacks',
      'Hardcoded optimal solutions for 3 and 5 elements (proven minimal)',
      'Greedy strategy: push smallest chunks first, then sort stack B back to A',
      'Visualization: operations count scales as O(n log n) for chunk strategy'
    ],
    githubUrl: 'https://github.com/oussama-fa/push_swap_42',
  },
];

export const deepDiveCategories = [
  { id: 'all', label: 'All' },
  { id: 'graphics', label: 'Graphics' },
  { id: 'systems', label: 'Systems' },
  { id: 'network', label: 'Network' },
  { id: 'devops', label: 'DevOps' },
  { id: 'fullstack', label: 'Full Stack' },
] as const;