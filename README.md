<div align="center">

**Portfólio · Marca · Ferramentas de Engenharia Civil**

# Site profissional - Engenhaeiro Michell

Site profissional do engenheiro civil **Michell Ribeiro** — presença digital, identidade de marca e calculadoras para o dia a dia da obra e do projeto.

<br/>

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14%2B-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-estrito-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-validação-3E67B1?style=for-the-badge)

<br/>

> 🚧 **Em desenvolvimento inicial** — a base do site em Next.js já está no repositório.

</div>

---

## 📋 Sobre o projeto

O site reúne **três frentes principais**:

<table>
<tr>
<td width="33%" align="center">
<h3>📁 Portfólio</h3>
Trajetória, projetos e competências técnicas
</td>
<td width="33%" align="center">
<h3>✨ Marca</h3>
Identidade visual e posicionamento profissional
</td>
<td width="33%" align="center">
<h3>🧮 Ferramentas</h3>
Simuladores e calculadoras de engenharia civil
</td>
</tr>
</table>

<br/>

> 💡 As calculadoras são o **núcleo técnico** do projeto: interfaces simples para o usuário, com toda a lógica de engenharia protegida no servidor.

---

## 🛠️ Stack tecnológica

|     | Tecnologia                                          | Papel no projeto                      |
| :-: | :-------------------------------------------------- | :------------------------------------ |
| ⚡  | [**Next.js 14+**](https://nextjs.org/) · App Router | Framework principal                   |
| 🔷  | [**TypeScript**](https://www.typescriptlang.org/)   | Tipagem estrita em todo o código      |
| 🎨  | [**Tailwind CSS**](https://tailwindcss.com/)        | Estilização                           |
| ✅  | [**Zod**](https://zod.dev/)                         | Validação de dados nas Server Actions |

---

## 🔒 Arquitetura e segurança

<div align="center">

### A propriedade intelectual é a prioridade máxima

Fórmulas, regras de dimensionamento e lógica de engenharia **nunca** são expostas no bundle do navegador.

</div>

```mermaid
flowchart LR
    A["🖥️ Client Component<br/><small>formulário · UI</small>"]
    B["⚙️ Server Action"]
    C["✅ Validação Zod"]
    D["📐 /lib/engineering/<br/><small>funções puras · server</small>"]
    E["📊 Resultado final"]

    A -->|"dados de entrada"| B
    B --> C
    C --> D
    D --> E
    E -->|"exibe na tela"| A

    style A fill:#1e293b,stroke:#38bdf8,color:#f8fafc
    style B fill:#1e293b,stroke:#a78bfa,color:#f8fafc
    style C fill:#1e293b,stroke:#34d399,color:#f8fafc
    style D fill:#1e293b,stroke:#fbbf24,color:#f8fafc
    style E fill:#1e293b,stroke:#f472b6,color:#f8fafc
```

<br/>

<table>
<tr>
<td>

#### 🖥️ Client Components

`"use client"`

Apenas interface — formulários, loading e exibição de resultados.

**Sem cálculos.**

</td>
<td>

#### ⚙️ Server Actions

`"use server"`

Único canal entre os formulários e a matemática.

</td>
<td>

#### 📐 Isolamento de domínio

`/lib/engineering/`

Lógica de engenharia estritamente no backend.

</td>
</tr>
</table>

<br/>

#### Fluxo das calculadoras

```
 1️⃣  Formulário coleta os dados        (fck, base, altura, cobrimento…)
 2️⃣  Server Action recebe o payload
 3️⃣  Zod valida os dados de entrada
 4️⃣  /lib/engineering/ executa os cálculos
 5️⃣  Apenas o resultado final retorna ao cliente
 6️⃣  Interface exibe o resultado ao usuário
```

---

## 🚀 Como executar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

---

## 📂 Estrutura atual

```
Site-Michell-Eng/
│
├── 📁 app/                    # Rotas e páginas (App Router)
│   ├── page.tsx               # Início
│   ├── portfolio/             # Portfólio
│   ├── marca/                 # Marca
│   └── ferramentas/           # Ferramentas
├── 🧩 components/             # Componentes de UI reutilizáveis
├── 📚 lib/
│   ├── engineering/           # Lógica de cálculo (somente servidor)
│   └── validation/            # Schemas Zod
├── 🖧 server/
│   └── services/              # Serviços de backend
├── 📋 rules.cursorrules       # Diretrizes para desenvolvimento com IA
└── 📄 README.md
```

---

## ✍️ Padrões de código

| Princípio           | Detalhe                                                               |
| :------------------ | :-------------------------------------------------------------------- |
| 🧩 **Modularidade** | Componentes curtos, reutilizáveis e focados                           |
| 🔷 **Tipagem**      | Entradas e saídas explícitas em todas as funções de cálculo           |
| 📐 **Nomenclatura** | Termos técnicos de engenharia preservados (`fck`, `fyk`, `wklimite`…) |

<br/>

---
