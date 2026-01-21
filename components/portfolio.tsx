import { ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "TechFlow Dashboard",
    category: "Aplicacao Web",
    description: "Dashboard SaaS para gestao de projetos com analytics em tempo real e integracao com APIs externas.",
    tech: ["Next.js", "TypeScript", "Supabase"],
    metrics: "+40% produtividade",
  },
  {
    title: "NeoShop",
    category: "E-commerce",
    description: "Loja virtual de alta conversao com checkout otimizado e sistema de recomendacao por IA.",
    tech: ["React", "Node.js", "Stripe"],
    metrics: "98% Core Web Vitals",
  },
  {
    title: "FinanceHub",
    category: "Fintech",
    description: "Plataforma de gestao financeira com graficos interativos e relatorios automatizados.",
    tech: ["Next.js", "PostgreSQL", "Chart.js"],
    metrics: "+3x conversao",
  },
  {
    title: "MedConnect",
    category: "HealthTech",
    description: "Sistema de agendamento medico com telemedicina integrada e prontuario eletronico.",
    tech: ["React", "AWS", "WebRTC"],
    metrics: "50k usuarios",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-sm font-mono text-accent mb-4">{"// PORTFOLIO"}</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Projetos que{" "}
              <span className="text-accent">entregamos</span>
            </h2>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-foreground font-medium hover:text-accent transition-colors"
          >
            Ver todos
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.title}
              href="#"
              className="group block p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-mono text-accent">{project.category}</span>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors mt-1">
                    {project.title}
                  </h3>
                </div>
                <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-5 h-5 text-foreground" />
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-1 bg-secondary text-xs font-mono text-muted-foreground rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-medium text-accent">{project.metrics}</span>
              </div>

              {/* Project preview placeholder */}
              <div className="mt-6 aspect-video bg-secondary rounded-lg overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-4xl text-border">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
