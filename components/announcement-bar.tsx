"use client"

import { useState } from "react"
import { Truck, X } from "lucide-react"

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="bg-accent text-accent-foreground">
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-10 py-2 text-center text-xs font-medium sm:text-sm">
        <Truck className="size-4 shrink-0" aria-hidden="true" />
        <p>Envio grátis em compras acima de 50€!</p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-accent-foreground/15"
          aria-label="Fechar aviso de envio"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
