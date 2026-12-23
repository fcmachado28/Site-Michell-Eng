import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Portfólio",
};

const placeholders = [
  {
    title: "Trajetória",
    description: "Formação, experiências e áreas de atuação serão publicadas aqui.",
  },
  {
    title: "Projetos",
    description: "Obras, estudos e entregas técnicas entram nesta seção.",
  },
  {
    title: "Competências",
    description: "Especialidades de projeto, obra e acompanhamento técnico.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfólio"
        title="Trajetória e projetos de engenharia."
        description="Espaço reservado para apresentar a experiência profissional de Michell Ribeiro."
      />
      <section className="mx-auto grid w-full max-w-6xl gap-5 px-6 py-16 md:grid-cols-3">
        {placeholders.map((item) => (
          <article
            key={item.title}
            className="rounded-3xl border border-line bg-surface p-6"
          >
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
          </article>
        ))}
      </section>
    </>
  );
}
