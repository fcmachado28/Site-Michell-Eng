import Link from "next/link";

const fronts = [
  {
    href: "/portfolio",
    title: "Portfólio",
    description: "Trajetória, projetos e competências técnicas.",
  },
  {
    href: "/marca",
    title: "Marca",
    description: "Identidade visual e posicionamento profissional.",
  },
  {
    href: "/ferramentas",
    title: "Ferramentas",
    description: "Simuladores e calculadoras para obra e projeto.",
  },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              Engenheiro Civil
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Presença digital e ferramentas para o dia a dia da engenharia.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              Base inicial do site de Michell Ribeiro, com espaço para portfólio,
              identidade de marca e calculadoras técnicas.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/portfolio"
                className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Ver portfólio
              </Link>
              <Link
                href="/ferramentas"
                className="rounded-full border border-line bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                Abrir ferramentas
              </Link>
            </div>
          </div>
          <aside className="rounded-3xl border border-line bg-background p-6">
            <p className="text-sm font-semibold text-brand">Em desenvolvimento</p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Esta versão organiza a estrutura do site. Os conteúdos finais de
              projetos, marca e calculadoras entram nas próximas etapas.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-5 px-6 py-16 md:grid-cols-3">
        {fronts.map((front) => (
          <Link
            key={front.href}
            href={front.href}
            className="rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-brand"
          >
            <h2 className="text-xl font-semibold">{front.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{front.description}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
