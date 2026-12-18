export interface ProjectItem {
  id: string
  title: string
  summary: string
  detail: string
  image: string
  imageAlt: string
  tags: string[]
  repoUrl: string
}

export const DOSSIER = {
  handle: '@SalmonTree',
  email: 'masurium7@gmail.com',
  heroImage: '/assets/river-pines.jpg',
  heroAlt: 'Pine forest beside rocky mountain water',
  quote: '"I have made this longer than usual because I have not had time to make it shorter."',
  quoteAuthor: '— Blaise Pascal',
  intro: [
    'I love building things that solve real problems and force me to grow. Technology genuinely fascinates me, so I’m always digging into how things work under the hood. When I’m off the keyboard, I’m busy chasing way too many hobbies.',
    'Interested in software? Feel free to hit me up!',
  ],
  bio: [
    'I have a hard time accepting that something works without pulling it apart or implementing it myself from scratch. I picked software because of its low barrier to entry—it lets me experiment freely and solve real problems without spending a dime.',
    'Initially, I did all of it solo. Self-reliance teaches you a lot, and you can get surprisingly far on your own—until you hit the ceiling of doing everything in your own head. What drives me now is building the community I didn’t have when I started: a space for people who think differently and actually want to ship.',
  ],
  projects: [
    {
      id: 'chip8',
      title: 'CHIP-8 emulator running classic ROMs',
      summary: 'Virtual machine focused on accurate timing and ROM behavior, made using Rust.',
      detail: 'Cycle-accurate opcode execution, display buffer rendering, and keyboard state handling.',
      image: '/assets/chip8-screen.png',
      imageAlt: 'CHIP-8 emulator running Pong',
      tags: ['Rust', 'Emulator'],
      repoUrl: 'https://github.com/SalmonTree1/Champ-8',
    },
    {
      id: 'kelan',
      title: 'Local-first terminal journal for people who think faster than apps load',
      summary: 'Daily notes and weekly planning without leaving the terminal, built in Rust.',
      detail: 'Plain-text storage, zero cloud lock-in, and fast keyboard-driven logs.',
      image: '/assets/kelan-term.png',
      imageAlt: 'kelan terminal UI showing weekly vision board',
      tags: ['Rust', 'CLI'],
      repoUrl: 'https://github.com/SalmonTree1/kelan',
    },
  ] satisfies ProjectItem[],
  photos: {
    fuji: { src: '/assets/fuji.jpg', alt: 'Mt. Fuji', label: 'Mt. Fuji', tilt: '-rotate-3' },
    nyc: { src: '/assets/nyc.jpg', alt: 'NYC', label: 'NYC', tilt: 'rotate-3' },
  },
  travel:
    'Across the US, Singapore, Thailand, Japan, Saudi Arabia, several other countries, and trips closer to home, the part that sticks isn’t just landmarks—it’s what I notice. Waiting rooms, storefronts, how streets are laid out. You start reading what shaped a place, how people move differently, and what we share.',
  notes:
    'Outside my regular coursework, I dive into STEM and humanities research, reading books, and learning Mandarin Chinese as it helps me challenge what I think I already know.',
  lifeOutside:
    'I spend my free time drawing and I have started making small videos about picking up new skills, helping people who care about the process somewhere to gather.\n\nI also play tennis and on the court, excuses run out faster than stamina, and you get one split second to read a bounce before the ball leaves you behind.',
  links: {
    github: 'https://github.com/SalmonTree1',
    instagram: 'https://instagram.com/salmontree11',
    x: 'https://x.com/masuriumm',
    youtube: 'https://youtube.com/@Masurium',
  },
}
