"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="text-xl lg:text-2xl font-sans tracking-tight">ATELIER</div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm tracking-wide hover:text-accent transition-colors">
              브랜드 소개
            </a>
            <a href="#values" className="text-sm tracking-wide hover:text-accent transition-colors">
              가치
            </a>
            <a href="#collections" className="text-sm tracking-wide hover:text-accent transition-colors">
              컬렉션
            </a>
            <a href="#team" className="text-sm tracking-wide hover:text-accent transition-colors">
              팀
            </a>
            <a href="#contact" className="text-sm tracking-wide hover:text-accent transition-colors">
              문의
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a
                href="#about"
                className="text-sm tracking-wide hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                브랜드 소개
              </a>
              <a
                href="#values"
                className="text-sm tracking-wide hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                가치
              </a>
              <a
                href="#collections"
                className="text-sm tracking-wide hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                컬렉션
              </a>
              <a
                href="#team"
                className="text-sm tracking-wide hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                팀
              </a>
              <a
                href="#contact"
                className="text-sm tracking-wide hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                문의
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
