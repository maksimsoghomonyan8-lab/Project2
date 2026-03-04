"use client"

import Link from "next/link"
import { Apple, Carrot, Milk, Beef, GlassWater, Wheat } from "lucide-react"

const categories = [
  { name: "Овощи", icon: Carrot, color: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400" },
  { name: "Фрукты", icon: Apple, color: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400" },
  { name: "Молочные продукты", icon: Milk, color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400" },
  { name: "Мясо", icon: Beef, color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400" },
  { name: "Напитки", icon: GlassWater, color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400" },
  { name: "Бакалея", icon: Wheat, color: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400" },
]

export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Категории</h2>
          <p className="mt-1 text-sm text-muted-foreground">Выберите раздел для быстрого поиска</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map(({ name, icon: Icon, color }, i) => (
          <Link
            key={name}
            href={`/catalog?category=${encodeURIComponent(name)}`}
            className="animate-fade-in-up group flex flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center transition-all hover:shadow-md hover:-translate-y-0.5"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 ${color}`}>
              <Icon className="h-7 w-7" />
            </div>
            <span className="text-sm font-semibold text-foreground">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
