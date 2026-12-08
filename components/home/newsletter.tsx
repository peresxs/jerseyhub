"use client"

import { useState } from "react"
import { Mail, Send } from "lucide-react"

export function Newsletter() {
  const [message, setMessage] = useState("")

  return (
    <section aria-labelledby="newsletter" className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <div className="flex flex-col gap-5 rounded-2xl bg-primary px-6 py-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10">
            <Mail className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 id="newsletter" className="text-lg font-bold">
              Subscreve a nossa newsletter
            </h2>
            <p className="text-sm text-primary-foreground/75">Recebe novidades e promoções exclusivas.</p>
          </div>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setMessage("Protótipo académico: a subscrição ainda não está ativa.")
          }}
          className="flex w-full max-w-md gap-2"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            O teu email
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            maxLength={254}
            placeholder="O teu email"
            className="h-11 min-w-0 flex-1 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60"
          />
          <button
            type="submit"
            aria-label="Subscrever newsletter"
            className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:bg-accent/90"
          >
            <Send className="size-4" aria-hidden="true" />
          </button>
        </form>
      </div>
      {message && (
        <p role="status" className="mt-3 text-sm text-muted-foreground">
          {message}
        </p>
      )}
    </section>
  )
}
