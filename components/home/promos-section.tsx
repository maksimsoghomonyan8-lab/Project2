"use client"

import Link from "next/link"
import { Percent, Gift, Zap } from "lucide-react"

const promos = [
  {
    icon: Percent,
    title: "Скидка 20% на фрукты",
    description: "Только эту неделю! Все свежие фрукты со скидкой 20%.",
    color: "bg-orange-50 border-orange-200 dark:bg-orange-950/30 dark:border-orange-800",
    iconColor: "text-orange-600 dark:text-orange-400",
    category: "Фрукты",
  },
  {
    icon: Gift,
    title: "Бесплатная доставка",
    description: "При заказе от 2000 ₽ доставка за наш счёт.",
    color: "bg-primary/5 border-primary/20",
    iconColor: "text-primary",
    category: "",
  },
  {
    icon: Zap,
    title: "Новинки: Свежая выпечка",
    description: "Попробуйте свежую выпечку каждое утро.",
    color: "bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-800",
    iconColor: "text-amber-600 dark:text-amber-400",
    category: "Бакалея",
  },
]

export function PromosSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Акции и предложения</h2>
        <p className="mt-1 text-sm text-muted-foreground">Не упустите выгодные предложения</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {promos.map(({ icon: Icon, title, description, color, iconColor, category }, i) => (
          <Link
            key={title}
            href={category ? `/catalog?category=${encodeURIComponent(category)}` : "/catalog"}
            className={`animate-fade-in-up group flex flex-col rounded-xl border p-6 transition-all hover:shadow-md hover:-translate-y-0.5 ${color}`}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <Icon className={`mb-4 h-8 w-8 ${iconColor}`} />
            <h3 className="mb-2 text-lg font-bold text-foreground">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
