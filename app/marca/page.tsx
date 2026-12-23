import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Marca",
};

export default function MarcaPage() {
  return (
    <>
      <PageHero
        eyebrow="Marca"
        title="Identidade visual e posicionamento."
        description="Área dedicada à marca profissional: tom de voz, paleta, aplicações e presença digital."
      />
      <section className="mx-auto grid w-full max-w-6xl gap-5 px-6 py-16 md:grid-cols-2">
        <article className="rounded-3xl border border-line bg-surface p-6">
          <h2 className="text-xl font-semibold">Paleta inicial</h2>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="h-20 rounded-2xl bg-brand" />
            <div className="h-20 rounded-2xl bg-accent" />
            <div className="h-20 rounded-2xl bg-foreground" />
          </div>
        </article>
        <article className="rounded-3xl border border-line bg-surface p-6">
          <h2 className="text-xl font-semibold">Direção</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            A base visual usa tons de obra e concreto, com verde técnico e
            detalhe em areia. A identidade final pode evoluir sem mudar a
            estrutura das páginas.
          </p>
        </article>
      </section>
    </>
  );
}
