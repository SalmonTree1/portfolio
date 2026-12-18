import { useState, type ReactNode } from 'react'
import { Home, FolderOpen, Notebook, Palette } from 'lucide-react'
import {
  SiGithub,
  SiInstagram,
  SiX,
  SiYoutube,
} from '@icons-pack/react-simple-icons'
import { DOSSIER } from '../data/dossier'

interface DockProps {
  onToggleTheme: () => void
}

interface DockItem {
  id: string
  label: string
  icon: ReactNode
  href?: string
  external?: boolean
  onClick?: () => void
  hoverColor?: string
}

const BASE_SIZE = 40
const MAX_SIZE = 56
const INFLUENCE = 90 // px distance for macOS-style neighbor magnification

export function Dock({ onToggleTheme }: DockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null)

  const items: (DockItem | 'divider')[] = [
    { id: 'home', label: 'Home', href: '#top', icon: <Home className="h-[46%] w-[46%]" /> },
    { id: 'projects', label: 'Projects', href: '#projects', icon: <FolderOpen className="h-[46%] w-[46%]" /> },
    { id: 'life', label: 'Life outside code', href: '#life', icon: <Notebook className="h-[46%] w-[46%]" /> },
    'divider',
    {
      id: 'github',
      label: 'GitHub',
      href: DOSSIER.links.github,
      external: true,
      icon: <SiGithub className="h-[46%] w-[46%] fill-current" />,
      hoverColor: 'hover:text-white',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: DOSSIER.links.instagram,
      external: true,
      icon: <SiInstagram className="h-[46%] w-[46%] fill-current" />,
      hoverColor: 'hover:text-[#E4405F]',
    },
    {
      id: 'x',
      label: 'X',
      href: DOSSIER.links.x,
      external: true,
      icon: <SiX className="h-[46%] w-[46%] fill-current" />,
      hoverColor: 'hover:text-white',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: DOSSIER.links.youtube,
      external: true,
      icon: <SiYoutube className="h-[46%] w-[46%] fill-current" />,
      hoverColor: 'hover:text-[#FF0000]',
    },
    'divider',
    {
      id: 'theme',
      label: 'Switch theme',
      onClick: onToggleTheme,
      icon: <Palette className="h-[46%] w-[46%]" />,
    },
  ]

  function getSize(el: HTMLElement | null) {
    if (mouseX === null || !el) return BASE_SIZE
    const rect = el.getBoundingClientRect()
    const center = rect.left + rect.width / 2
    const dist = Math.abs(mouseX - center)
    if (dist > INFLUENCE) return BASE_SIZE
    const ratio = 1 - dist / INFLUENCE
    return BASE_SIZE + (MAX_SIZE - BASE_SIZE) * (ratio * ratio)
  }

  return (
    <nav
      aria-label="Primary dock"
      onMouseMove={(e) => setMouseX(e.clientX)}
      onMouseLeave={() => setMouseX(null)}
      className="fixed bottom-4 left-1/2 z-40 flex h-[56px] -translate-x-1/2 items-end gap-1.5 rounded-full border border-white/5 bg-[#3c4335]/95 px-2.5 pb-2 shadow-lg backdrop-blur-md"
    >
      {items.map((item, idx) => {
        if (item === 'divider') {
          return (
            <span
              key={`div-${idx}`}
              aria-hidden="true"
              className="mx-0.5 mb-0.5 h-9 w-[1.5px] shrink-0 bg-[#181b13]/90"
            />
          )
        }

        const className = `group relative flex shrink-0 items-center justify-center rounded-full bg-[#1a1d15] text-[#c7cbbd] ring-1 ring-white/5 transition-[width,height,color] duration-150 ease-out ${item.hoverColor ?? 'hover:text-white'}`

        const renderInner = (node: ReactNode) => (
          <>
            {node}
            <span className="pointer-events-none absolute -top-8 rounded bg-[#1a1d15] px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              {item.label}
            </span>
          </>
        )

        const refCallback = (el: HTMLElement | null) => {
          if (!el) return
          const size = getSize(el)
          el.style.width = `${size}px`
          el.style.height = `${size}px`
        }

        if (item.onClick) {
          return (
            <button
              key={item.id}
              ref={refCallback}
              type="button"
              onClick={item.onClick}
              aria-label={item.label}
              style={{ width: BASE_SIZE, height: BASE_SIZE }}
              className={className}
            >
              {renderInner(item.icon)}
            </button>
          )
        }

        return (
          <a
            key={item.id}
            ref={refCallback}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
            aria-label={item.label}
            style={{ width: BASE_SIZE, height: BASE_SIZE }}
            className={className}
          >
            {renderInner(item.icon)}
          </a>
        )
      })}
    </nav>
  )
}
