"use client"

import Link from "next/link"
import { ShoppingCart, ArrowLeft } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { CartItem } from "@/components/cart/cart-item"
import { CartSummary } from "@/components/cart/cart-summary"
import { Button } from "@/components/ui/button"

export default function CartPage() {
  const { cartItems, clearCart } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-8">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
          <ShoppingCart className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Корзина пуста</h1>
        <p className="mt-2 text-muted-foreground">
          Добавьте товары из каталога, чтобы оформить заказ
        </p>
        <Link href="/catalog" className="mt-6">
          <Button className="h-12 gap-2 rounded-xl px-8 text-base font-semibold">
            <ArrowLeft className="h-4 w-4" />
            Перейти в каталог
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Корзина</h1>
          <p className="mt-1 text-muted-foreground">
            {cartItems.length}{" "}
            {cartItems.length === 1 ? "товар" : cartItems.length < 5 ? "товара" : "товаров"}
          </p>
        </div>
        <Button
          variant="ghost"
          onClick={clearCart}
          className="text-sm text-muted-foreground hover:text-destructive"
        >
          Очистить корзину
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <CartSummary />
        </div>
      </div>
    </div>
  )
}
