import Link from "next/link";
import { ArrowRight, Code2, Zap, Shield } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-20 pb-16 px-6 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl" />
      
      <div className="mx-auto max-w-7xl w-full relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full border border-border mb-8">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Disponivel para novos projetos</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground mb-6">
            Construimos o{" "}
            <span className="text-accent">futuro</span>
            <br />
            da sua presenca digital
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
            Sites de alta performance, escalaveis e otimizados para conversao. 
            Utilizamos as tecnologias mais modernas do mercado.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="#contato"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors"
            >
              Solicitar Orcamento
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground font-medium rounded hover:bg-secondary transition-colors"
            >
              Ver Projetos
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">98%</p>
              <p className="text-sm text-muted-foreground">Performance Score</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">+50</p>
              <p className="text-sm text-muted-foreground">Projetos Entregues</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">3x</p>
              <p className="text-sm text-muted-foreground">Mais Conversoes</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">24/7</p>
              <p className="text-sm text-muted-foreground">Suporte Tecnico</p>
            </div>
          </div>
        </div>

        {/* Features cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition-colors group">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <Code2 className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Codigo Limpo</h3>
            <p className="text-sm text-muted-foreground">Desenvolvimento com as melhores praticas e padroes da industria.</p>
          </div>
          <div className="p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition-colors group">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Alta Performance</h3>
            <p className="text-sm text-muted-foreground">Sites otimizados para carregar em menos de 2 segundos.</p>
          </div>
          <div className="p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition-colors group">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Seguro & Escalavel</h3>
            <p className="text-sm text-muted-foreground">Infraestrutura robusta pronta para crescer com seu negocio.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
