"use client"

import Link from "next/link"
import { ArrowRight, Clock, Truck, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-foreground shadow-sm">
            <Clock className="h-4 w-4 text-primary" />
            <span>Доставка за 30-60 минут</span>
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Свежие продукты{" "}
            <span className="text-primary">прямо к двери</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Широкий ассортимент свежих овощей, фруктов, молочных продуктов и мяса.
            Быстрая доставка по Москве каждый день.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/catalog">
              <Button size="lg" className="h-12 gap-2 rounded-xl px-8 text-base font-semibold">
                Перейти в каталог
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-6">
            {[
              { icon: Truck, label: "Бесплатная доставка от 1500 ₽" },
              { icon: Clock, label: "Доставка от 30 минут" },
              { icon: ShieldCheck, label: "Гарантия свежести" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="h-4 w-4 text-primary" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
