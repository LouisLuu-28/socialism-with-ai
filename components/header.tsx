'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  const sections = [
    { id: 'intro', label: 'Giới thiệu' },
    { id: 'theory', label: 'Lý thuyết' },
    { id: 'application', label: 'Vận dụng' },
    { id: 'solutions', label: 'Giải pháp' },
    { id: 'conclusion', label: 'Kết luận' },
    { id: 'quiz', label: 'Quiz' },
  ]

  const handleNavClick = (id: string) => {
    setActiveSection(id)
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-background via-background to-background/95 backdrop-blur-md border-b border-primary/20 shadow-sm">
      <div className="max-w-5xl mx-auto px-8 py-5 flex items-center justify-between">
        <Link 
          href="#" 
          className="font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
          HCM202
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground hover:bg-primary/10 rounded-lg transition-colors duration-200"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden md:flex gap-1">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => handleNavClick(section.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <nav className="md:hidden border-t border-primary/10 bg-gradient-to-b from-background to-secondary/10 px-8 py-4 space-y-2 animate-in slide-in-from-top-2">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => handleNavClick(section.id)}
              className={`block px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
