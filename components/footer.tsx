import Link from "next/link";
import { Terminal, Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent flex items-center justify-center rounded">
                <Terminal className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="font-semibold text-lg tracking-tight text-foreground">
                Nexus<span className="text-accent">Dev</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Transformamos ideias em experiencias digitais de alta performance. 
              Sites modernos, rapidos e escalaveis.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 bg-secondary rounded flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-secondary/80 transition-colors">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-secondary rounded flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-secondary/80 transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-secondary rounded flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-secondary/80 transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="#servicos" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Servicos
              </Link>
              <Link href="#portfolio" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Portfolio
              </Link>
              <Link href="#tecnologias" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Tecnologias
              </Link>
              <Link href="#contato" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Contato
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Servicos</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Sites Institucionais</span>
              <span className="text-sm text-muted-foreground">Aplicacoes Web</span>
              <span className="text-sm text-muted-foreground">E-commerce</span>
              <span className="text-sm text-muted-foreground">SEO & Performance</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border gap-4">
          <p className="text-sm text-muted-foreground">
            2025 NexusDev. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground font-mono">
            {"</"} Feito com Next.js e muito cafe {"/>"}
          </p>
        </div>
      </div>
    </footer>
  );
}
