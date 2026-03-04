"use client"

import { useState } from "react"
import Image from "next/image"
import {
  User,
  Phone,
  Mail,
  Pencil,
  Save,
  X,
  LogOut,
  Package,
  Clock,
  Truck,
  CheckCircle2,
  MapPin,
  CreditCard,
  Banknote,
  ShoppingBag,
  XCircle,
  Loader2,
} from "lucide-react"
import { useAuth, type GlobalOrder, type OrderStatus } from "@/context/auth-context"
import { PrivateRoute } from "@/components/private-route"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

function statusLabel(status: OrderStatus) {
  switch (status) {
    case "created":
      return { text: "Создан", icon: Clock, className: "bg-muted text-muted-foreground" }
    case "processing":
      return { text: "В обработке", icon: Loader2, className: "bg-accent/20 text-accent-foreground" }
    case "shipping":
      return { text: "Доставляется", icon: Truck, className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" }
    case "delivered":
      return { text: "Доставлен", icon: CheckCircle2, className: "bg-primary/10 text-primary" }
    case "cancelled":
      return { text: "Отменён", icon: XCircle, className: "bg-destructive/10 text-destructive" }
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function ProfileContent() {
  const { currentUser, updateProfile, logout, getUserOrders } = useAuth()
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState(currentUser?.name || "")
  const [editPhone, setEditPhone] = useState(currentUser?.phone || "")
  const [nameError, setNameError] = useState("")
  const [phoneError, setPhoneError] = useState("")

  if (!currentUser) return null

  const orders = getUserOrders()

  const startEdit = () => {
    setEditName(currentUser.name)
    setEditPhone(currentUser.phone)
    setNameError("")
    setPhoneError("")
    setEditing(true)
  }

  const cancelEdit = () => {
    setEditing(false)
    setNameError("")
    setPhoneError("")
  }

  const saveEdit = () => {
    let valid = true
    const phoneRegex = /^\+?[\d\s\-()]{7,15}$/

    if (!editName.trim()) {
      setNameError("Введите имя")
      valid = false
    } else if (editName.trim().length < 2) {
      setNameError("Имя слишком короткое")
      valid = false
    } else {
      setNameError("")
    }

    if (!editPhone.trim()) {
      setPhoneError("Введите телефон")
      valid = false
    } else if (!phoneRegex.test(editPhone)) {
      setPhoneError("Некорректный формат телефона")
      valid = false
    } else {
      setPhoneError("")
    }

    if (!valid) return

    updateProfile({ name: editName.trim(), phone: editPhone.trim() })
    setEditing(false)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Мой профиль</h1>
        <Button variant="outline" onClick={logout} className="gap-2 rounded-xl text-sm">
          <LogOut className="h-4 w-4" />
          Выйти
        </Button>
      </div>

      {/* User Info Card */}
      <div className="mb-8 rounded-2xl border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">Личные данные</h2>
          {!editing && (
            <Button
              variant="ghost"
              size="sm"
              onClick={startEdit}
              className="gap-2 text-sm text-primary hover:text-primary"
            >
              <Pencil className="h-4 w-4" />
              Редактировать
            </Button>
          )}
        </div>

        {editing ? (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Имя
                </Label>
                <Input
                  id="edit-name"
                  value={editName}
                  onChange={(e) => { setEditName(e.target.value); if (nameError) setNameError("") }}
                  className={cn("h-11 rounded-lg", nameError && "border-destructive")}
                />
                {nameError && <p className="text-xs text-destructive">{nameError}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone" className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  Телефон
                </Label>
                <Input
                  id="edit-phone"
                  value={editPhone}
                  onChange={(e) => { setEditPhone(e.target.value); if (phoneError) setPhoneError("") }}
                  className={cn("h-11 rounded-lg", phoneError && "border-destructive")}
                />
                {phoneError && <p className="text-xs text-destructive">{phoneError}</p>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={saveEdit} className="gap-2 rounded-xl text-sm font-semibold">
                <Save className="h-4 w-4" />
                Сохранить
              </Button>
              <Button variant="ghost" onClick={cancelEdit} className="gap-2 rounded-xl text-sm">
                <X className="h-4 w-4" />
                Отмена
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Имя</p>
                <p className="truncate text-sm font-semibold text-foreground">{currentUser.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Телефон</p>
                <p className="truncate text-sm font-semibold text-foreground">{currentUser.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="truncate text-sm font-semibold text-foreground">{currentUser.email}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Order History */}
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">История заказов</h2>
            <p className="text-sm text-muted-foreground">
              {orders.length > 0
                ? `${orders.length} ${orders.length === 1 ? "заказ" : orders.length < 5 ? "заказа" : "заказов"}`
                : "Заказов пока нет"}
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="mb-1 text-base font-semibold text-foreground">Заказов пока нет</p>
            <p className="mb-6 text-sm text-muted-foreground">
              Перейдите в каталог, чтобы выбрать свежие продукты
            </p>
            <Link href="/catalog">
              <Button className="gap-2 rounded-xl text-sm font-semibold">
                Перейти в каталог
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const s = statusLabel(order.status)
              return (
                <div
                  key={order.id}
                  className="rounded-xl border bg-background p-5 transition-colors hover:bg-muted/30"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-foreground">
                        {"#"}{order.id.slice(0, 8).toUpperCase()}
                      </span>
                      <Badge variant="secondary" className={cn("gap-1 text-xs", s.className)}>
                        <s.icon className="h-3 w-3" />
                        {s.text}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{formatDate(order.date)}</span>
                  </div>

                  <div className="mb-3 flex flex-wrap gap-2">
                    {order.products.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-1.5">
                        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md">
                          <Image src={item.image} alt={item.name} fill sizes="32px" className="object-cover" />
                        </div>
                        <span className="text-xs text-foreground">
                          {item.name} <span className="text-muted-foreground">x{item.quantity}</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-3" />

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {order.address}
                    </span>
                    <span className="flex items-center gap-1">
                      {order.paymentMethod === "card" ? <CreditCard className="h-3.5 w-3.5" /> : <Banknote className="h-3.5 w-3.5" />}
                      {order.paymentMethod === "card" ? "Картой" : "Наличными"}
                    </span>
                    <span className="ml-auto text-sm font-bold text-foreground">
                      {order.totalPrice} {"₽"}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ProfilePage() {
  return (
    <PrivateRoute>
      <ProfileContent />
    </PrivateRoute>
  )
}
