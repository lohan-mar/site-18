"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Terminal } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent flex items-center justify-center rounded">
              <Terminal className="w-4 h-4 text-accent-foreground" />
            </div>
            <span className="font-semibold text-lg tracking-tight text-foreground">
              Nexus<span className="text-accent">Dev</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#servicos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Servicos
            </Link>
            <Link href="#portfolio" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Portfolio
            </Link>
            <Link href="#tecnologias" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Stack
            </Link>
            <Link href="#contato" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contato
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="#contato"
              className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors"
            >
              Iniciar Projeto
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden mt-6 pb-6 flex flex-col gap-4 border-t border-border pt-6">
            <Link href="#servicos" className="text-foreground py-2" onClick={() => setIsOpen(false)}>
              Servicos
            </Link>
            <Link href="#portfolio" className="text-foreground py-2" onClick={() => setIsOpen(false)}>
              Portfolio
            </Link>
            <Link href="#tecnologias" className="text-foreground py-2" onClick={() => setIsOpen(false)}>
              Stack
            </Link>
            <Link href="#contato" className="text-foreground py-2" onClick={() => setIsOpen(false)}>
              Contato
            </Link>
            <Link
              href="#contato"
              className="mt-4 px-5 py-3 bg-primary text-primary-foreground text-center font-medium rounded"
              onClick={() => setIsOpen(false)}
            >
              Iniciar Projeto
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
