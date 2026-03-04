import { Leaf, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">FreshMart</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Свежие продукты с доставкой до двери. Работаем ежедневно с 8:00 до 23:00.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Навигация</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Главная</Link>
              <Link href="/catalog" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Каталог</Link>
              <Link href="/cart" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Корзина</Link>
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Контакты</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+7 (800) 123-45-67</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@freshmart.ru</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Москва, ул. Тверская, 1</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          {'2026 FreshMart. Все права защищены.'}
        </div>
      </div>
    </footer>
  )
}
