import { MessageSquare, Lightbulb, Code, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Discovery",
    description: "Entendemos seu negocio, objetivos e publico-alvo para criar a estrategia ideal.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Design",
    description: "Prototipamos e validamos a interface antes de comecar o desenvolvimento.",
  },
  {
    icon: Code,
    number: "03",
    title: "Desenvolvimento",
    description: "Codigo limpo, testes e revisoes para garantir qualidade e performance.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Deploy & Suporte",
    description: "Lancamento, monitoramento continuo e suporte tecnico dedicado.",
  },
];

export function Process() {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-accent mb-4">{"// PROCESSO"}</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Como <span className="text-accent">trabalhamos</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Metodologia agil com entregas incrementais para voce acompanhar cada etapa do projeto.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-px bg-border -translate-x-1/2" />
              )}
              
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-20 h-20 bg-card border border-border rounded-lg flex items-center justify-center group hover:border-accent/50 transition-colors">
                    <step.icon className="w-8 h-8 text-accent" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-accent-foreground text-xs font-mono font-bold rounded flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
