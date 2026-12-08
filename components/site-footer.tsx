import Link from "next/link"
import { Logo } from "@/components/logo"
import { InstagramIcon, TikTokIcon, XIcon, YouTubeIcon } from "@/components/social-icons"

const links = [
  { href: "/ajuda", label: "Ajuda" },
  { href: "/ajuda#termos", label: "Termos e Condições" },
  { href: "/ajuda#privacidade", label: "Política de Privacidade" },
  { href: "/ajuda#contactos", label: "Contactos" },
]

const socials = [
  { href: "https://www.instagram.com", label: "Instagram", icon: InstagramIcon },
  { href: "https://www.tiktok.com", label: "TikTok", icon: TikTokIcon },
  { href: "https://www.youtube.com", label: "YouTube", icon: YouTubeIcon },
  { href: "https://x.com", label: "X", icon: XIcon },
]

const payments = ["VISA", "Mastercard", "MB WAY"]

export function SiteFooter() {
  return (
    <footer className="bg-primary pb-[calc(4rem+env(safe-area-inset-bottom))] text-primary-foreground md:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <Logo inverted />
          <p className="text-sm text-primary-foreground/70">Veste a tua paixão.</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">Segue-nos</p>
          <ul className="flex items-center gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{"© 2026 JerseyHub · Gustavo Peres Viana · Técnico de Informática e Gestão"}</p>
          <ul className="flex items-center gap-2">
            {payments.map((payment) => (
              <li key={payment} className="rounded bg-card px-2 py-1 text-[10px] font-bold text-foreground">
                {payment}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
