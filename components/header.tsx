"use client"

import { ShoppingCart, Search, Menu, X } from "lucide-react"

interface HeaderProps {
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
  cartCount: number
}

export default function Header({ isMenuOpen, setIsMenuOpen, cartCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-black border-b border-gray-900">
      {/* Top Bar */}
      <div className="text-center py-2 bg-gray-900 text-xs text-gray-400">
        POWERED BY YOUR YOUTUBE CHANNEL TECH BOX HINDI
      </div>

      {/* Navigation */}
      <div className="px-4 py-4 flex items-center justify-between">
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-1">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <div className="flex-1 flex justify-center">
          <img
            src="//noctowls.com/cdn/shop/files/logo.png?v=1757503029&width=180"
            alt="Noctowls"
            className="h-12 w-auto"
            loading="eager"
          />
        </div>

        {/* Search & Cart */}
        <div className="flex gap-3">
          <button className="p-1">
            <Search size={24} />
          </button>
          <button className="p-1 relative">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="px-4 py-4 border-t border-gray-900 bg-gray-950 space-y-3">
          <a href="#" className="block text-sm hover:text-red-600 transition">
            Home
          </a>
          <a href="#" className="block text-sm hover:text-red-600 transition">
            Catalog
          </a>
          <a href="#" className="block text-sm hover:text-red-600 transition">
            Contact
          </a>
        </nav>
      )}
    </header>
  )
}
