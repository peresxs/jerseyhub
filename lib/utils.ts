import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const currency = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" })

export function formatPrice(value: number) {
  return currency.format(value)
}

export const kitLabels = {
  principal: "Principal",
  alternativo: "Alternativo",
  terceiro: "Terceiro",
  retro: "Retro",
} as const
