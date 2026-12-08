import Link from "next/link"
import { Shirt } from "lucide-react"
import { cn } from "@/lib/utils"

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="JerseyHub — página inicial">
      <span className="relative flex size-10 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 32 36"
          className={cn("absolute inset-0 size-full", inverted ? "text-primary-foreground" : "text-primary")}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16 1 30 5.6v13.9C30 28.2 24 33.2 16 35.6 8 33.2 2 28.2 2 19.5V5.6L16 1Z" />
        </svg>
        <Shirt
          className={cn("relative size-4", inverted ? "text-primary" : "text-primary-foreground")}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </span>
      <span
        className={cn(
          "text-2xl font-extrabold tracking-tight",
          inverted ? "text-primary-foreground" : "text-foreground",
        )}
      >
        Jersey<span className="text-accent">Hub</span>
      </span>
    </Link>
  )
}
