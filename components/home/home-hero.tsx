import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <Image
        src="/hero-stadium.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-foreground/55 via-foreground/35 to-foreground/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-2 px-4 py-8 md:grid-cols-[1.05fr_1fr] md:gap-8 md:py-12">
        <div className="flex flex-col items-start gap-4 md:gap-5">
          <h1 className="animate-rise text-4xl font-extrabold leading-[1.1] text-primary-foreground sm:text-5xl md:text-6xl">
            Veste a tua <span className="text-accent">paixão.</span>
          </h1>
          <p
            className="animate-rise max-w-sm text-pretty leading-relaxed text-primary-foreground/85 md:text-lg"
            style={{ animationDelay: "80ms" }}
          >
            As melhores camisolas de futebol, num só lugar.
          </p>
          <Link
            href="/catalogo"
            className="animate-rise inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 md:text-base"
            style={{ animationDelay: "160ms" }}
          >
            Explorar camisolas
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative h-56 w-full sm:h-72 md:h-[340px]">
          <Image
            src="/hero-jerseys.png"
            alt="Três camisolas de futebol: verde, branca e preta"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="scale-105 object-contain [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_68%)]"
          />
        </div>
      </div>
    </section>
  )
}
