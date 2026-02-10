// src/components/layout/Header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Menu, X } from 'lucide-react';

export function Header() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-martial text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-3xl group-hover:scale-110 transition-transform">🥋</span>
            <span className="text-xl font-bold">
              Artes Marciales UY
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/escuelas" 
              className="text-white/90 hover:text-white transition flex items-center gap-2 hover:scale-105 transform duration-200"
            >
              <Search className="w-4 h-4" />
              <span>Buscar Escuelas</span>
            </Link>
            <Link 
              href="/disciplinas" 
              className="text-white/90 hover:text-white transition hover:scale-105 transform duration-200"
            >
              Disciplinas
            </Link>
            <Link 
              href="/mapa" 
              className="text-white/90 hover:text-white transition flex items-center gap-2 hover:scale-105 transform duration-200"
            >
              <MapPin className="w-4 h-4" />
              <span>Mapa</span>
            </Link>
          </nav>

          <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Mobile menu */}
            {isMenuOpen && (
              <div className="absolute top-full left-40 right-0 bg-gray-900 md:hidden shadow-lg">
                <div className="flex flex-col space-y-2 p-4">
                  <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-primary-400 py-2">
                    Inicio
                  </Link>
                  <Link href="/escuelas" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-primary-400 py-2">
                    Escuelas
                  </Link>
                  <Link href="/disciplinas" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-primary-400 py-2">
                    Disciplinas
                  </Link>
                  <Link href="/mapa" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-primary-400 py-2">
                    Mapa
                  </Link>
                </div>
              </div>
            )}
        </div>
      </div>
    </header>
  );
}
