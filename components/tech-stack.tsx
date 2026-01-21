const technologies = [
  { name: "Next.js", category: "Framework", description: "React framework para producao" },
  { name: "React", category: "Library", description: "Biblioteca UI declarativa" },
  { name: "TypeScript", category: "Language", description: "JavaScript com tipos" },
  { name: "Tailwind CSS", category: "Styling", description: "CSS utility-first" },
  { name: "Node.js", category: "Runtime", description: "JavaScript no servidor" },
  { name: "PostgreSQL", category: "Database", description: "Banco relacional robusto" },
  { name: "Vercel", category: "Platform", description: "Deploy e hosting" },
  { name: "Supabase", category: "BaaS", description: "Backend as a Service" },
];

export function TechStack() {
  return (
    <section id="tecnologias" className="py-24 px-6 bg-card">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-accent mb-4">{"// TECNOLOGIAS"}</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Stack <span className="text-accent">moderna</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Utilizamos as tecnologias mais atuais e consolidadas do mercado para entregar projetos de alta qualidade.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="p-6 bg-background border border-border rounded-lg hover:border-accent/50 transition-all group text-center"
            >
              <p className="text-xs font-mono text-accent mb-2">{tech.category}</p>
              <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                {tech.name}
              </h3>
              <p className="text-xs text-muted-foreground">{tech.description}</p>
            </div>
          ))}
        </div>

        {/* Code snippet decoration */}
        <div className="mt-16 p-6 bg-background border border-border rounded-lg overflow-hidden">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 bg-destructive rounded-full" />
            <span className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="ml-4 text-xs font-mono text-muted-foreground">nexus-dev.ts</span>
          </div>
          <pre className="font-mono text-sm text-muted-foreground overflow-x-auto">
            <code>{`const projeto = {
  cliente: "SeuNegocio",
  tecnologias: ["Next.js", "TypeScript", "Tailwind"],
  performance: "98/100",
  prazo: "entrega_no_prazo",
  suporte: "24/7"
};

// Vamos construir algo incrivel juntos
iniciarProjeto(projeto);`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
