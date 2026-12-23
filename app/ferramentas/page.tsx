import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Ferramentas",
};

const tools = [
  {
    title: "Calculadoras de obra",
    description:
      "Os formulários vão coletar os dados na interface. Os cálculos ficam no servidor.",
  },
  {
    title: "Validação de entrada",
    description:
      "Cada envio será conferido com Zod antes de qualquer processamento técnico.",
  },
  {
    title: "Resultado objetivo",
    description:
      "A tela recebe apenas o resultado final, sem expor a lógica de engenharia.",
  },
];

export default function FerramentasPage() {
  return (
    <>
      <PageHero
        eyebrow="Ferramentas"
        title="Calculadoras com lógica protegida no servidor."
        description="A interface será simples. Fórmulas, regras de dimensionamento e validações técnicas ficam fora do navegador."
      />
      <section className="mx-auto grid w-full max-w-6xl gap-5 px-6 py-16 md:grid-cols-3">
        {tools.map((tool) => (
          <article
            key={tool.title}
            className="rounded-3xl border border-line bg-surface p-6"
          >
            <h2 className="text-xl font-semibold">{tool.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{tool.description}</p>
          </article>
        ))}
      </section>
    </>
  );
}
