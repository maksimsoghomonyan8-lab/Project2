"use client"

import Image from "next/image"
import { Plus, Check, ShoppingCart } from "lucide-react"
import { useCart, type Product } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, isInCart } = useCart()
  const inCart = isInCart(product.id)

  const handleAdd = () => {
    addToCart(product)
    toast.success(`${product.name} добавлен в корзину`)
  }

  return (
    <div
      className="animate-fade-in-up group flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={index < 4}
          loading={index < 4 ? "eager" : "lazy"}
        />
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
            {product.weight}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="mb-1 text-xs font-medium text-primary">{product.category}</span>
        <h3 className="mb-2 text-sm font-semibold leading-snug text-foreground line-clamp-2">
          {product.name}
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <span className="text-lg font-bold text-foreground">{product.price}</span>
            <span className="ml-1 text-sm text-muted-foreground">{"₽"}</span>
          </div>
          <Button
            size="sm"
            onClick={handleAdd}
            className={cn(
              "h-9 gap-1.5 rounded-lg text-xs font-semibold transition-all",
              inCart
                ? "bg-primary/15 text-primary hover:bg-primary/25"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {inCart ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">В корзине</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <ShoppingCart className="h-3.5 w-3.5" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
