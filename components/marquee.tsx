"use client";

export function Marquee() {
  const techs = [
    "NEXT.JS",
    "REACT",
    "TYPESCRIPT",
    "TAILWIND",
    "NODE.JS",
    "POSTGRESQL",
    "VERCEL",
    "AWS",
  ];

  return (
    <section className="py-4 bg-secondary border-y border-border overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...techs, ...techs, ...techs].map((tech, index) => (
          <span
            key={index}
            className="mx-8 text-sm font-mono text-muted-foreground tracking-wider flex items-center gap-8"
          >
            {tech}
            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
