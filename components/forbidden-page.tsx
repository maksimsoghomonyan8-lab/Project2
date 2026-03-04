import Link from "next/link"
import { ShieldX } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ForbiddenPage() {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 py-12 text-center">
      <div className="animate-fade-in-up">
        <div className="mb-6 flex h-24 w-24 mx-auto items-center justify-center rounded-full bg-destructive/10">
          <ShieldX className="h-12 w-12 text-destructive" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">403</h1>
        <p className="mt-2 text-lg text-muted-foreground">Доступ запрещён</p>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          У вас нет прав для доступа к этой странице. Войдите как администратор.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/admin">
            <Button variant="outline" className="gap-2 rounded-xl text-sm">
              Войти как админ
            </Button>
          </Link>
          <Link href="/">
            <Button className="gap-2 rounded-xl text-sm">
              На главную
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
