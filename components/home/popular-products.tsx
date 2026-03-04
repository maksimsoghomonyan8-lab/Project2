"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import productsData from "@/data/products.json"
import type { Product } from "@/context/cart-context"

const products = (productsData as Product[])
  .sort((a, b) => b.popularity - a.popularity)
  .slice(0, 8)

export function PopularProducts() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Популярные товары</h2>
          <p className="mt-1 text-sm text-muted-foreground">Самые востребованные продукты этой недели</p>
        </div>
        <Link
          href="/catalog"
          className="hidden items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary/80 sm:flex"
        >
          Смотреть все
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
      <div className="mt-8 text-center sm:hidden">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
        >
          Смотреть все товары
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
