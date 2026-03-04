"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Mail, Lock, Eye, EyeOff, UserPlus, Leaf, User, Phone } from "lucide-react"
import { useAuth } from "@/context/auth-context"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface FormData {
  name: string
  phone: string
  email: string
  password: string
  confirmPassword: string
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
  password?: string
  confirmPassword?: string
  general?: string
}

export default function RegisterPage() {
  const router = useRouter()
  const { register, isAuthenticated } = useAuth()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/profile")
    }
  }, [isAuthenticated, router])

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field] || errors.general) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        delete copy.general
        return copy
      })
    }
  }

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^\+?[\d\s\-()]{7,15}$/

    if (!formData.name.trim()) {
      newErrors.name = "Введите имя"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Имя слишком короткое"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Введите телефон"
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Некорректный формат телефона"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Введите email"
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Некорректный формат email"
    }

    if (!formData.password) {
      newErrors.password = "Введите пароль"
    } else if (formData.password.length < 6) {
      newErrors.password = "Минимум 6 символов"
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Подтвердите пароль"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Пароли не совпадают"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setTimeout(() => {
      const result = register({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        password: formData.password,
      })
      if (result.success) {
        router.push("/profile")
      } else {
        setErrors({ general: result.error })
      }
      setLoading(false)
    }, 300)
  }

  if (isAuthenticated) return null

  const fields: {
    key: keyof FormData
    label: string
    icon: typeof User
    placeholder: string
    type?: string
  }[] = [
    { key: "name", label: "Имя", icon: User, placeholder: "Иван Иванов" },
    { key: "phone", label: "Телефон", icon: Phone, placeholder: "+7 (999) 123-45-67" },
    { key: "email", label: "Email", icon: Mail, placeholder: "your@email.com", type: "email" },
  ]

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
            <Leaf className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Регистрация</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Создайте аккаунт для отслеживания заказов
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          {errors.general && (
            <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
              <div key={field.key} className="space-y-2">
                <Label
                  htmlFor={field.key}
                  className="flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <field.icon className="h-4 w-4 text-muted-foreground" />
                  {field.label}
                </Label>
                <Input
                  id={field.key}
                  type={field.type || "text"}
                  placeholder={field.placeholder}
                  value={formData[field.key]}
                  onChange={(e) => update(field.key, e.target.value)}
                  className={cn("h-11 rounded-lg", errors[field.key] && "border-destructive")}
                />
                {errors[field.key] && (
                  <p className="text-xs text-destructive">{errors[field.key]}</p>
                )}
              </div>
            ))}

            {/* Password */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Lock className="h-4 w-4 text-muted-foreground" />
                Пароль
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Минимум 6 символов"
                  value={formData.password}
                  onChange={(e) => update("password", e.target.value)}
                  className={cn("h-11 rounded-lg pr-10", errors.password && "border-destructive")}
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
              {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label
                htmlFor="confirmPassword"
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Lock className="h-4 w-4 text-muted-foreground" />
                Подтвердите пароль
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Повторите пароль"
                  value={formData.confirmPassword}
                  onChange={(e) => update("confirmPassword", e.target.value)}
                  className={cn("h-11 rounded-lg pr-10", errors.confirmPassword && "border-destructive")}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showConfirm ? "Скрыть пароль" : "Показать пароль"}
                >
                  {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-destructive">{errors.confirmPassword}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full gap-2 rounded-xl text-sm font-semibold"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )}
              {loading ? "Регистрация..." : "Создать аккаунт"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {"Уже есть аккаунт? "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Войти
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
