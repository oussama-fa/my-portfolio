export interface GameProject {
  id: string;
  name: string;
  description: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  videoUrl?: string;
  deepDiveIds: string[];
  cartridgeClass: 'cartridge-so_long' | 'cartridge-cub3d';
  borderChar: string;
}

export const gameProjects: GameProject[] = [
  {
    id: 'so_long',
    name: 'so_long',
    description: '2D tile-based top-down game with sprite animation, collectibles, and map validation.',
    tech: ['C', 'MiniLibX', 'X11'],
    features: [
      'Tile-based movement with collision detection',
      'Animated sprite rendering (player, collectibles, enemies)',
      'Map parsing (.ber format) with validation: walls, valid path, required elements',
      'Collectible system — collect all to unlock exit',
      'Win/lose conditions with custom messages',
      'Enemy patrol paths (bonus)'
    ],
    githubUrl: 'https://github.com/oussama-fa/so_long_42',
    videoUrl: '/videos/So_long_gameplay.mp4',
    deepDiveIds: ['minilibx-pipeline'],
    cartridgeClass: 'cartridge-so_long',
    borderChar: '░',
  },
  {
    id: 'cub3d',
    name: 'cub3d',
    description: 'Raycasting 3D engine — Wolfenstein-style first-person renderer built from scratch.',
    tech: ['C', 'MiniLibX', 'X11'],
    features: [
      'Digital Differential Analyzer (DDA) for grid traversal',
      'Textured walls with XPM format support',
      'Floor and ceiling casting with perspective correction',
      'Player movement, rotation, and collision detection',
      'Minimap with player position and orientation',
      'Map parsing from .cub configuration files',
      'Sprite rendering and mouse look (bonus)'
    ],
    githubUrl: 'https://github.com/oussama-fa/cub3d_42',
    videoUrl: '/videos/Cub3d_gameplay.mp4',
    deepDiveIds: ['raycasting-dda', 'minilibx-pipeline'],
    cartridgeClass: 'cartridge-cub3d',
    borderChar: '█',
  },
];