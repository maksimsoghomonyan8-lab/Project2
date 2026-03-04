"use client"

import Link from "next/link"
import { ArrowRight, ShoppingBag } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function CartSummary() {
  const { totalPrice, totalQuantity } = useCart()

  const deliveryFee = totalPrice >= 1500 ? 0 : 199
  const total = totalPrice + deliveryFee

  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-foreground">
        <ShoppingBag className="h-5 w-5" />
        Итого
      </h2>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Товары ({totalQuantity})
          </span>
          <span className="font-medium text-foreground">{totalPrice} {"₽"}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Доставка</span>
          <span className={deliveryFee === 0 ? "font-medium text-primary" : "font-medium text-foreground"}>
            {deliveryFee === 0 ? "Бесплатно" : `${deliveryFee} ₽`}
          </span>
        </div>
        {deliveryFee > 0 && (
          <p className="text-xs text-muted-foreground">
            До бесплатной доставки осталось {1500 - totalPrice} {"₽"}
          </p>
        )}
        <Separator />
        <div className="flex justify-between">
          <span className="text-base font-bold text-foreground">К оплате</span>
          <span className="text-xl font-bold text-foreground">{total} {"₽"}</span>
        </div>
      </div>

      <Link href="/checkout" className="mt-6 block">
        <Button className="h-12 w-full gap-2 rounded-xl text-base font-semibold">
          Оформить заказ
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </div>
  )
}
