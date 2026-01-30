'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-surface border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black text-primary tracking-tighter">
          ERNESTO<span className="text-text">AUTO</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-text hover:text-primary font-medium">Inicio</Link>
          <Link href="/vehiculos" className="text-text hover:text-primary font-medium">Vehículos</Link>
          <Link href="/nosotros" className="text-text hover:text-primary font-medium">Nosotros</Link>
          <Link href="/contacto" className="text-text hover:text-primary font-medium">Contacto</Link>
        </nav>

        <div className="hidden md:block">
            <a href="https://wa.me/5491100000000" className="flex items-center gap-2 text-primary font-bold hover:text-primary-hover">
                <Phone size={18} /> <span>11 4567 8900</span>
            </a>
        </div>

        <button
          className="md:hidden p-2 text-text"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menú"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-surface border-b border-border px-4 py-4 space-y-4 animate-fadeIn">
          <Link href="/" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Inicio</Link>
          <Link href="/vehiculos" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Vehículos</Link>
          <Link href="/nosotros" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Nosotros</Link>
          <Link href="/contacto" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Contacto</Link>
          <Link href="/libro-de-quejas" className="block text-sm text-text-muted py-2 border-t mt-2" onClick={() => setIsOpen(false)}>Libro de Quejas</Link>
        </div>
      )}
    </header>
  );
};