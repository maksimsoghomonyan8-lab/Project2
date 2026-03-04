"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Shield, Lock, User, Eye, EyeOff } from "lucide-react"
import { useAuth } from "@/context/auth-context"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export default function AdminLoginPage() {
  const router = useRouter()
  const { isAdmin, adminLogin } = useAuth()
  const [loginStr, setLoginStr] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAdmin) {
      router.push("/admin/dashboard")
    }
  }, [isAdmin, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!loginStr.trim() || !password.trim()) {
      setError("Заполните все поля")
      return
    }

    setLoading(true)
    setTimeout(() => {
      const result = adminLogin(loginStr, password)
      if (result.success) {
        router.push("/admin/dashboard")
      } else {
        setError(result.error || "Ошибка входа")
      }
      setLoading(false)
    }, 400)
  }

  if (isAdmin) return null

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-foreground">
            <Shield className="h-7 w-7 text-background" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Вход для администратора</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Панель управления FreshMart
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          {error && (
            <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-login" className="flex items-center gap-2 text-sm font-medium text-foreground">
                <User className="h-4 w-4 text-muted-foreground" />
                Логин
              </Label>
              <Input
                id="admin-login"
                placeholder="Логин администратора"
                value={loginStr}
                onChange={(e) => { setLoginStr(e.target.value); if (error) setError("") }}
                className="h-11 rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-password" className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Lock className="h-4 w-4 text-muted-foreground" />
                Пароль
              </Label>
              <div className="relative">
                <Input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Пароль"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (error) setError("") }}
                  className="h-11 rounded-lg pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full gap-2 rounded-xl text-sm font-semibold"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              ) : (
                <Shield className="h-4 w-4" />
              )}
              {loading ? "Вход..." : "Войти в панель"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
