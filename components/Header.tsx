import Link from "next/link";

const links = [
  { href: "/", label: "Início" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/marca", label: "Marca" },
  { href: "/ferramentas", label: "Ferramentas" },
];

export function Header() {
  return (
    <header className="border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Engenharia Civil
          </span>
          <span className="text-lg font-semibold text-foreground">
            Michell Ribeiro
          </span>
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
