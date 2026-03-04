"use client"

import Image from "next/image"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCart, type CartItem as CartItemType } from "@/context/cart-context"
import { Button } from "@/components/ui/button"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart()

  return (
    <div className="flex gap-4 rounded-xl border bg-card p-4 transition-shadow hover:shadow-sm">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-24 sm:w-24">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-foreground sm:text-base">{item.name}</h3>
            <p className="text-xs text-muted-foreground">{item.weight}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => removeFromCart(item.id)}
            className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
            aria-label={`Удалить ${item.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 rounded-lg border bg-secondary">
            <button
              onClick={() => decreaseQuantity(item.id)}
              className="flex h-8 w-8 items-center justify-center rounded-l-lg text-foreground transition-colors hover:bg-muted"
              aria-label="Уменьшить количество"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="flex h-8 w-8 items-center justify-center text-sm font-semibold text-foreground">
              {item.quantity}
            </span>
            <button
              onClick={() => increaseQuantity(item.id)}
              className="flex h-8 w-8 items-center justify-center rounded-r-lg text-foreground transition-colors hover:bg-muted"
              aria-label="Увеличить количество"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="text-base font-bold text-foreground">
            {item.price * item.quantity} {"₽"}
          </span>
        </div>
      </div>
    </div>
  )
}
