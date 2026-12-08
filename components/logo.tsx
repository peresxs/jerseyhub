import Link from "next/link"
import { Shirt } from "lucide-react"
import { cn } from "@/lib/utils"

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} aria-label="JerseyHub — página inicial">
      <span className="flex size-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
        <Shirt className="size-5" aria-hidden="true" />
      </span>
      <span
        className={cn(
          "font-display text-2xl font-extrabold uppercase tracking-tight",
          inverted ? "text-primary-foreground" : "text-foreground",
        )}
      >
        Jersey<span className={inverted ? "text-accent" : "text-muted-foreground"}>Hub</span>
      </span>
    </Link>
  )
}
