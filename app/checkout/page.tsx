"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { CreditCard, Banknote, CheckCircle2, ArrowLeft, MapPin, User, Phone, MessageSquare } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { useAuth } from "@/context/auth-context"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface FormData {
  name: string
  phone: string
  address: string
  payment: "card" | "cash"
  comment: string
}

interface FormErrors {
  name?: string
  phone?: string
  address?: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const { cartItems, totalPrice, clearCart } = useCart()
  const { isAuthenticated, currentUser, addOrder } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    address: "",
    payment: "card",
    comment: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && cartItems.length === 0 && !submitted) {
      router.push("/catalog")
    }
  }, [mounted, cartItems.length, submitted, router])

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Введите имя"
    }

    const phoneRegex = /^\+?[\d\s\-()]{7,15}$/
    if (!formData.phone.trim()) {
      newErrors.phone = "Введите телефон"
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Некорректный формат телефона"
    }

    if (!formData.address.trim()) {
      newErrors.address = "Введите адрес доставки"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    // Save order globally (requires login)
    if (isAuthenticated) {
      addOrder({
        products: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        totalPrice,
        address: formData.address,
        paymentMethod: formData.payment,
        comment: formData.comment || undefined,
      })
    }

    clearCart()
    setSubmitted(true)
  }

  if (!mounted) return null

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-8">
        <div className="animate-fade-in-up">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Заказ оформлен!</h1>
          <p className="mt-3 max-w-md text-muted-foreground">
            Спасибо за заказ! Мы свяжемся с вами для подтверждения.
            Ожидайте доставку в течение 30-60 минут.
          </p>
          <Link href="/catalog" className="mt-8 inline-block">
            <Button size="lg" className="h-12 gap-2 rounded-xl px-8 text-base font-semibold">
              Продолжить покупки
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const deliveryFee = totalPrice >= 1500 ? 0 : 199
  const total = totalPrice + deliveryFee

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Link href="/cart" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Вернуться в корзину
      </Link>

      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Оформление заказа</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Contact Info */}
            <div className="rounded-xl border bg-card p-6">
              <h2 className="mb-4 text-lg font-bold text-foreground">Контактные данные</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <User className="h-4 w-4 text-muted-foreground" />
                    Имя
                  </Label>
                  <Input
                    id="name"
                    placeholder="Иван Иванов"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={cn("h-11 rounded-lg", errors.name && "border-destructive")}
                  />
                  {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    Телефон
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+7 (999) 123-45-67"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={cn("h-11 rounded-lg", errors.phone && "border-destructive")}
                  />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="rounded-xl border bg-card p-6">
              <h2 className="mb-4 text-lg font-bold text-foreground">Адрес доставки</h2>
              <div className="space-y-2">
                <Label htmlFor="address" className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  Адрес
                </Label>
                <Input
                  id="address"
                  placeholder="Улица, дом, квартира"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={cn("h-11 rounded-lg", errors.address && "border-destructive")}
                />
                {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-xl border bg-card p-6">
              <h2 className="mb-4 text-lg font-bold text-foreground">Способ оплаты</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, payment: "card" })}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-4 text-left transition-all",
                    formData.payment === "card"
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-card hover:border-primary/30"
                  )}
                >
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    formData.payment === "card" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground">Картой</span>
                    <p className="text-xs text-muted-foreground">Visa, Mastercard, Мир</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, payment: "cash" })}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-4 text-left transition-all",
                    formData.payment === "cash"
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-card hover:border-primary/30"
                  )}
                >
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    formData.payment === "cash" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    <Banknote className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground">Наличными</span>
                    <p className="text-xs text-muted-foreground">При получении</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Comment */}
            <div className="rounded-xl border bg-card p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-foreground">
                <MessageSquare className="h-5 w-5 text-muted-foreground" />
                Комментарий к заказу
              </h2>
              <Textarea
                placeholder="Домофон, этаж, код подъезда..."
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                className="min-h-[80px] rounded-lg resize-none"
              />
            </div>
          </div>

          {/* Order Summary sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border bg-card p-6">
              <h2 className="mb-4 text-lg font-bold text-foreground">Ваш заказ</h2>

              <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="truncate text-foreground">{item.name} x{item.quantity}</span>
                    <span className="shrink-0 font-medium text-foreground">{item.price * item.quantity} {"₽"}</span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Товары</span>
                  <span className="font-medium text-foreground">{totalPrice} {"₽"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Доставка</span>
                  <span className={deliveryFee === 0 ? "font-medium text-primary" : "font-medium text-foreground"}>
                    {deliveryFee === 0 ? "Бесплатно" : `${deliveryFee} ₽`}
                  </span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between">
                <span className="text-base font-bold text-foreground">Итого</span>
                <span className="text-xl font-bold text-foreground">{total} {"₽"}</span>
              </div>

              <Button type="submit" className="mt-6 h-12 w-full gap-2 rounded-xl text-base font-semibold">
                Подтвердить заказ
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
