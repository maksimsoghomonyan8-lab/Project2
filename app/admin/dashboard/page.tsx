"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  Package,
  DollarSign,
  Users,
  ShoppingBag,
  Search,
  Trash2,
  Eye,
  X,
  Clock,
  Loader2,
  Truck,
  CheckCircle2,
  XCircle,
  ArrowUpDown,
  MapPin,
  CreditCard,
  Banknote,
  Phone,
  Mail,
  User,
  LogOut,
  Shield,
  ChevronDown,
} from "lucide-react"
import { useAuth, type GlobalOrder, type OrderStatus } from "@/context/auth-context"
import { ForbiddenPage } from "@/components/forbidden-page"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import products from "@/data/products.json"

const STATUS_OPTIONS: { value: OrderStatus | "all"; label: string }[] = [
  { value: "all", label: "Все заказы" },
  { value: "created", label: "Создан" },
  { value: "processing", label: "В обработке" },
  { value: "shipping", label: "Доставляется" },
  { value: "delivered", label: "Доставлен" },
  { value: "cancelled", label: "Отменён" },
]

const STATUS_ACTIONS: { value: OrderStatus; label: string; icon: typeof Clock; className: string }[] = [
  { value: "created", label: "Создан", icon: Clock, className: "bg-muted text-muted-foreground" },
  { value: "processing", label: "В обработке", icon: Loader2, className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  { value: "shipping", label: "Доставляется", icon: Truck, className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  { value: "delivered", label: "Доставлен", icon: CheckCircle2, className: "bg-primary/10 text-primary" },
  { value: "cancelled", label: "Отменён", icon: XCircle, className: "bg-destructive/10 text-destructive" },
]

function statusInfo(status: OrderStatus) {
  return STATUS_ACTIONS.find((s) => s.value === status) || STATUS_ACTIONS[0]
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function formatCurrency(n: number) {
  return n.toLocaleString("ru-RU")
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const { isAuthenticated, isAdmin, logout, getAllOrders, getAllUsers, updateOrderStatus, deleteOrder } = useAuth()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all")
  const [sortAsc, setSortAsc] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<GlobalOrder | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const allOrders = useMemo(() => getAllOrders(), [refreshKey, getAllOrders])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const allUsers = useMemo(() => getAllUsers(), [refreshKey, getAllUsers])

  const filteredOrders = useMemo(() => {
    let result = [...allOrders]

    if (statusFilter !== "all") {
      result = result.filter((o) => o.status === statusFilter)
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim()
      result = result.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.userName.toLowerCase().includes(q) ||
          o.email.toLowerCase().includes(q) ||
          o.phone.includes(q)
      )
    }

    result.sort((a, b) => {
      const da = new Date(a.date).getTime()
      const db = new Date(b.date).getTime()
      return sortAsc ? da - db : db - da
    })

    return result
  }, [allOrders, statusFilter, search, sortAsc])

  const stats = useMemo(() => ({
    totalOrders: allOrders.length,
    totalRevenue: allOrders.reduce((s, o) => s + o.totalPrice, 0),
    totalUsers: allUsers.length,
    totalProducts: products.length,
  }), [allOrders, allUsers])

  const handleStatusChange = useCallback((orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus)
    refresh()
    toast.success(`Статус заказа обновлён: ${statusInfo(newStatus).label}`)
    if (selectedOrder?.id === orderId) {
      setSelectedOrder((prev) => prev ? { ...prev, status: newStatus } : null)
    }
  }, [updateOrderStatus, refresh, selectedOrder])

  const handleDelete = useCallback((orderId: string) => {
    deleteOrder(orderId)
    refresh()
    toast.success("Заказ удалён")
    if (selectedOrder?.id === orderId) {
      setSelectedOrder(null)
    }
  }, [deleteOrder, refresh, selectedOrder])

  if (!mounted) return null
  if (!isAuthenticated || !isAdmin) return <ForbiddenPage />

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Top Bar */}
      <div className="sticky top-16 z-40 border-b bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
              <Shield className="h-4 w-4 text-background" />
            </div>
            <span className="text-sm font-bold text-foreground">Панель администратора</span>
          </div>
          <Button variant="ghost" size="sm" className="gap-2 text-sm text-muted-foreground" onClick={() => { logout(); router.push("/") }}>
            <LogOut className="h-4 w-4" />
            Выйти
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border bg-card p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.totalOrders}</p>
            <p className="text-xs text-muted-foreground">Всего заказов</p>
          </div>
          <div className="rounded-2xl border bg-card p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20">
              <DollarSign className="h-5 w-5 text-accent-foreground" />
            </div>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(stats.totalRevenue)} {"₽"}</p>
            <p className="text-xs text-muted-foreground">Общая выручка</p>
          </div>
          <div className="rounded-2xl border bg-card p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
              <Users className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.totalUsers}</p>
            <p className="text-xs text-muted-foreground">Пользователей</p>
          </div>
          <div className="rounded-2xl border bg-card p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30">
              <ShoppingBag className="h-5 w-5 text-amber-700 dark:text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.totalProducts}</p>
            <p className="text-xs text-muted-foreground">Товаров в каталоге</p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mb-6 rounded-2xl border bg-card p-4 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Поиск по номеру, имени, email, телефону..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 rounded-lg pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setStatusFilter(opt.value)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                    statusFilter === opt.value
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {opt.label}
                </button>
              ))}
              <button
                onClick={() => setSortAsc(!sortAsc)}
                className="flex items-center gap-1 rounded-lg bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:bg-muted/80"
              >
                <ArrowUpDown className="h-3 w-3" />
                {sortAsc ? "Сначала старые" : "Сначала новые"}
              </button>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="rounded-2xl border bg-card shadow-sm">
          <div className="border-b p-4">
            <h2 className="text-lg font-bold text-foreground">
              Заказы
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({filteredOrders.length})
              </span>
            </h2>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-sm font-semibold text-foreground">Заказов не найдено</p>
              <p className="mt-1 text-xs text-muted-foreground">Попробуйте изменить фильтры или поисковый запрос</p>
            </div>
          ) : (
            <div className="divide-y">
              {filteredOrders.map((order) => {
                const si = statusInfo(order.status)
                return (
                  <div key={order.id} className="p-4 transition-colors hover:bg-muted/20">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      {/* Left: Order info */}
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-bold text-foreground">
                            {"#"}{order.id.slice(0, 8).toUpperCase()}
                          </span>
                          <Badge variant="secondary" className={cn("gap-1 text-xs", si.className)}>
                            <si.icon className="h-3 w-3" />
                            {si.label}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{formatDate(order.date)}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="h-3.5 w-3.5" />
                            {order.userName}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5" />
                            {order.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="h-3.5 w-3.5" />
                            {order.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {order.address}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {order.products.slice(0, 3).map((item) => (
                            <span key={item.id} className="rounded-md bg-muted/60 px-2 py-1 text-xs text-foreground">
                              {item.name} x{item.quantity}
                            </span>
                          ))}
                          {order.products.length > 3 && (
                            <span className="rounded-md bg-muted/60 px-2 py-1 text-xs text-muted-foreground">
                              +{order.products.length - 3} ещё
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Right: Price, actions */}
                      <div className="flex flex-col items-end gap-3 lg:min-w-[220px]">
                        <div className="flex items-center gap-2">
                          {order.paymentMethod === "card" ? (
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Banknote className="h-4 w-4 text-muted-foreground" />
                          )}
                          <span className="text-lg font-bold text-foreground">{formatCurrency(order.totalPrice)} {"₽"}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Status select */}
                          <div className="relative">
                            <select
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                              className="h-8 appearance-none rounded-lg border bg-card pl-3 pr-8 text-xs font-medium text-foreground outline-none focus:ring-1 focus:ring-ring"
                            >
                              {STATUS_ACTIONS.map((s) => (
                                <option key={s.value} value={s.value}>{s.label}</option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => setSelectedOrder(order)}
                            aria-label="Просмотр заказа"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleDelete(order.id)}
                            aria-label="Удалить заказ"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4" onClick={() => setSelectedOrder(null)}>
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border bg-card p-6 shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Закрыть"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="mb-1 text-lg font-bold text-foreground">
              Заказ {"#"}{selectedOrder.id.slice(0, 8).toUpperCase()}
            </h3>
            <p className="mb-5 text-xs text-muted-foreground">{formatDate(selectedOrder.date)}</p>

            <div className="mb-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Клиент</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">{selectedOrder.userName}</p>
                </div>
                <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Телефон</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">{selectedOrder.phone}</p>
                </div>
                <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Email</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-foreground">{selectedOrder.email}</p>
                </div>
                <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Оплата</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    {selectedOrder.paymentMethod === "card" ? "Картой" : "Наличными"}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Адрес доставки</p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">{selectedOrder.address}</p>
              </div>
              {selectedOrder.comment && (
                <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Комментарий</p>
                  <p className="mt-0.5 text-sm text-foreground">{selectedOrder.comment}</p>
                </div>
              )}
            </div>

            <Separator className="my-4" />

            <h4 className="mb-3 text-sm font-bold text-foreground">Товары</h4>
            <div className="space-y-2">
              {selectedOrder.products.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-xl bg-muted/30 px-3 py-2">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                    <Image src={item.image} alt={item.name} fill sizes="40px" className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.price} {"₽"} x {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-foreground">{item.price * item.quantity} {"₽"}</span>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Итого</span>
              <span className="text-xl font-bold text-foreground">{formatCurrency(selectedOrder.totalPrice)} {"₽"}</span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <Badge variant="secondary" className={cn("gap-1 text-xs", statusInfo(selectedOrder.status).className)}>
                {(() => { const SI = statusInfo(selectedOrder.status).icon; return <SI className="h-3 w-3" /> })()}
                {statusInfo(selectedOrder.status).label}
              </Badge>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
