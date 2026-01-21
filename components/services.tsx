import { Globe, Smartphone, ShoppingCart, Search, Server, Palette } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Sites Institucionais",
    description: "Sites modernos e responsivos que representam sua marca com excelencia e convertem visitantes em clientes.",
    features: ["Design Personalizado", "SEO Otimizado", "Analytics Integrado"],
  },
  {
    icon: Smartphone,
    title: "Aplicacoes Web",
    description: "Sistemas web completos com paineis administrativos, dashboards e funcionalidades sob medida.",
    features: ["Paineis Admin", "APIs REST", "Tempo Real"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Lojas virtuais de alta conversao com checkout otimizado e integracoes de pagamento.",
    features: ["Checkout Rapido", "Multi-Pagamento", "Gestao de Estoque"],
  },
  {
    icon: Search,
    title: "SEO & Performance",
    description: "Otimizacao para mecanismos de busca e melhorias de velocidade para rankear melhor.",
    features: ["Core Web Vitals", "Schema Markup", "Analise Competitiva"],
  },
  {
    icon: Server,
    title: "Infraestrutura",
    description: "Deploy, hospedagem e manutencao com monitoramento 24/7 e backups automaticos.",
    features: ["CI/CD", "Monitoramento", "Backups"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Interfaces intuitivas e experiencias de usuario que encantam e retém visitantes.",
    features: ["Prototipagem", "Design System", "Testes A/B"],
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-24 px-6 bg-card">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-accent mb-4">{"// SERVICOS"}</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Solucoes completas para
            <br />
            <span className="text-accent">sua empresa</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Do conceito ao deploy, cuidamos de cada etapa do desenvolvimento do seu projeto digital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-6 bg-background border border-border rounded-lg hover:border-accent/50 transition-all group"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 bg-secondary text-xs font-mono text-muted-foreground rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
