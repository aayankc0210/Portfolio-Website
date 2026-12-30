/**
 * Project Registry
 * Each entry renders a thumbnail card on `/` and a dedicated detail page at `/#/projects/<id>`.
 */
export type ProjectCategory = 'SYSTEMS' | 'WEB' | 'LABS' | 'ARCHIVE';

export interface Project {
  id: string;
  code: string;
  title: string;
  category: ProjectCategory;
  year: string;
  status: 'ACTIVE' | 'COMPLETE' | 'ARCHIVED';
  summary: string;
  description?: string;
  thumbnail?: string;
  architecture: Array<string>;
  stack: Array<string>;
  repoUrl?: string;
  liveUrl?: string;
}

export const projects: Array<Project> = [
  {
    id: 'ku-student-marketplace',
    code: 'PRJ-01',
    title: 'KU STUDENT MARKETPLACE',
    category: 'WEB',
    year: '2026',
    status: 'ACTIVE',
    summary:
      'A marketplace website for Kathmandu University students and locals around Dhulikhel to buy and sell secondhand and refurbished goods.',
    description:
      'I noticed students around campus having a hard time affording expensive new textbooks, electronics, and hostel items. We planned a shared website for KU students and people nearby in Dhulikhel to buy and sell secondhand, refurbished, or lightly used goods so everyday student life is a bit easier.',
    thumbnail: './projects/ku-marketplace.jpg',
    architecture: [
      'Separate client and server workspaces built with the MERN stack',
      'Listing and browsing pages tailored for textbooks, electronics, notes, and hostel items',
      'REST API handling listings, categories, and exchanges between students',
    ],
    stack: ['MONGODB', 'EXPRESS', 'REACT', 'NODE.JS', 'JAVASCRIPT'],
    repoUrl: 'https://github.com/aayankc0210/ku-student-marketplace',
  },
  {
    id: 'taalcha',
    code: 'PRJ-02',
    title: 'TAALCHA PASSWORD MANAGER',
    category: 'SYSTEMS',
    year: '2026',
    status: 'COMPLETE',
    summary:
      'A local encrypted password manager built with C++, Slint UI, SQLite3, and OpenSSL AES encryption.',
    description:
      'I always wanted a solid local password manager with strong encryption, a good UI, and complete control over my own data without relying on the cloud. I built Taalcha as a semester project at Kathmandu University using C++, Slint UI, SQLite3, and OpenSSL.',
    thumbnail: './projects/taalcha.jpg',
    architecture: [
      'Local encrypted vault stored in SQLite3 with OpenSSL AES encryption',
      'Master password login protecting access to saved credentials',
      'Native desktop interface built with Slint UI and compiled using CMake and Ninja',
    ],
    stack: ['C++', 'SLINT UI', 'SQLITE3', 'OPENSSL', 'CMAKE'],
    repoUrl: 'https://github.com/aayankc0210/Taalcha',
  },
  {
    id: 'lenovo-osd',
    code: 'PRJ-03',
    title: 'LENOVO OSD',
    category: 'SYSTEMS',
    year: '2026',
    status: 'COMPLETE',
    summary:
      'Lightweight Linux on screen display daemon and CLI for Lenovo laptop hardware toggles with zero external dependencies.',
    description:
      'Switching to Linux on my Lenovo Legion meant losing the clean native popups for Fn Lock, camera privacy shutter, RGB keyboard modes, and lock keys. I built Lenovo OSD in pure Python using Linux kernel interfaces so it runs as a tiny user service with native KDE Plasma OSD popups, a simple CLI, and no custom kernel modules required.',
    thumbnail: './projects/lenovo-osd.jpg',
    architecture: [
      'Reads native Linux kernel interfaces including sysfs, evdev button events, and V4L2 camera privacy controls',
      'Triggers native KDE Plasma OSD popups over D Bus with automatic fallback to notify send on other desktops',
      'Includes a systemd user daemon and CLI that hot reloads configuration changes without restarting',
    ],
    stack: ['PYTHON', 'LINUX', 'D-BUS', 'SYSTEMD', 'EVDEV'],
    repoUrl: 'https://github.com/aayankc0210/Lenovo-OSD',
  },
];
