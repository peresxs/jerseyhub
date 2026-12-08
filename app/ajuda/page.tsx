import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Ajuda",
  description: "Ajuda, termos, privacidade e contactos do JerseyHub.",
}

const sections = [
  {
    id: "ajuda",
    title: "Ajuda",
    paragraphs: [
      "Pesquisa por equipa, país, liga ou época na barra de pesquisa ou usa os filtros do catálogo.",
      "Escolhe o tamanho na página da camisola e adiciona ao carrinho. Com sessão iniciada, o carrinho fica guardado na tua conta.",
      "Os envios, os preços e a disponibilidade são ilustrativos: este é um protótipo académico e não existem vendas reais.",
    ],
  },
  {
    id: "termos",
    title: "Termos e Condições",
    paragraphs: [
      "O JerseyHub é um projeto de PAP (Prova de Aptidão Profissional) desenvolvido no âmbito do curso de Técnico de Informática e Gestão.",
      "O catálogo, as imagens e os preços servem apenas para demonstração. Não é possível concluir encomendas nem efetuar pagamentos.",
    ],
  },
  {
    id: "privacidade",
    title: "Política de Privacidade",
    paragraphs: [
      "Para criar conta guardamos apenas o email e a palavra-passe (com hash) através do Supabase Auth.",
      "O carrinho e os favoritos ficam associados à tua conta e só são visíveis para ti. Não partilhamos dados com terceiros.",
    ],
  },
  {
    id: "contactos",
    title: "Contactos",
    paragraphs: [
      "Projeto desenvolvido por Gustavo Peres Viana.",
      "Para questões sobre o projeto, contacta o professor orientador da PAP na escola.",
    ],
  },
]

export default function HelpPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold md:text-4xl">Ajuda e informações</h1>
        <p className="text-muted-foreground">Tudo o que precisas de saber sobre o JerseyHub.</p>
      </header>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="flex scroll-mt-24 flex-col gap-3">
          <h2 className="text-xl font-bold md:text-2xl">{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <Link href="/catalogo" className="w-fit font-semibold text-primary underline underline-offset-4">
        Voltar ao catálogo
      </Link>
    </main>
  )
}
