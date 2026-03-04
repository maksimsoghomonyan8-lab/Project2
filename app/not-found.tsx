import Link from "next/link"
import { Home, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-8">
      <div className="mb-6">
        <span className="text-8xl font-bold text-primary/20">404</span>
      </div>
      <h1 className="text-3xl font-bold text-foreground">Страница не найдена</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        К сожалению, запрашиваемая страница не существует. Возможно, она была перемещена или удалена.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/">
          <Button size="lg" className="h-12 gap-2 rounded-xl px-8 text-base font-semibold">
            <Home className="h-4 w-4" />
            На главную
          </Button>
        </Link>
        <Link href="/catalog">
          <Button variant="outline" size="lg" className="h-12 gap-2 rounded-xl px-8 text-base font-semibold">
            <ArrowLeft className="h-4 w-4" />
            В каталог
          </Button>
        </Link>
      </div>
    </div>
  )
}
