"use client"

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react"

// --- Types ---
export type OrderStatus = "created" | "processing" | "shipping" | "delivered" | "cancelled"

export interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export interface GlobalOrder {
  id: string
  userId: string
  userName: string
  phone: string
  email: string
  address: string
  products: OrderItem[]
  totalPrice: number
  paymentMethod: "card" | "cash"
  comment?: string
  status: OrderStatus
  date: string
}

export interface UserData {
  id: string
  name: string
  phone: string
  email: string
  password: string
  role: "user" | "admin"
  orders: string[] // array of order IDs
}

interface AuthContextType {
  currentUser: UserData | null
  isAuthenticated: boolean
  isAdmin: boolean
  login: (email: string, password: string) => { success: boolean; error?: string }
  adminLogin: (loginStr: string, password: string) => { success: boolean; error?: string }
  register: (data: Omit<UserData, "id" | "role" | "orders">) => { success: boolean; error?: string }
  logout: () => void
  updateProfile: (data: { name: string; phone: string }) => void
  addOrder: (order: Omit<GlobalOrder, "id" | "date" | "status" | "userId" | "userName" | "phone" | "email">) => void
  getUserOrders: () => GlobalOrder[]
  getAllOrders: () => GlobalOrder[]
  getAllUsers: () => UserData[]
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  deleteOrder: (orderId: string) => void
  getProductsCount: () => number
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`
}

// --- LocalStorage helpers ---
function getUsers(): UserData[] {
  try {
    return JSON.parse(localStorage.getItem("fresh-users") || "[]")
  } catch {
    return []
  }
}

function saveUsers(users: UserData[]) {
  localStorage.setItem("fresh-users", JSON.stringify(users))
}

function getOrders(): GlobalOrder[] {
  try {
    return JSON.parse(localStorage.getItem("fresh-orders-global") || "[]")
  } catch {
    return []
  }
}

function saveOrders(orders: GlobalOrder[]) {
  localStorage.setItem("fresh-orders-global", JSON.stringify(orders))
}

function getCurrentUserId(): string | null {
  try {
    return localStorage.getItem("fresh-current-user")
  } catch {
    return null
  }
}

function setCurrentUserId(id: string | null) {
  if (id) {
    localStorage.setItem("fresh-current-user", id)
  } else {
    localStorage.removeItem("fresh-current-user")
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const userId = getCurrentUserId()
    if (userId) {
      // Check admin
      if (userId === "admin-root") {
        setCurrentUser({
          id: "admin-root",
          name: "Admin",
          phone: "",
          email: "admin@freshmart.ru",
          password: "",
          role: "admin",
          orders: [],
        })
      } else {
        const users = getUsers()
        const user = users.find((u) => u.id === userId)
        if (user) {
          setCurrentUser(user)
        } else {
          setCurrentUserId(null)
        }
      }
    }
    setLoaded(true)
  }, [])

  const persistUser = useCallback((user: UserData) => {
    const users = getUsers()
    const idx = users.findIndex((u) => u.id === user.id)
    if (idx >= 0) {
      users[idx] = user
    } else {
      users.push(user)
    }
    saveUsers(users)
    setCurrentUser(user)
    setCurrentUserId(user.id)
  }, [])

  const login = useCallback((email: string, password: string): { success: boolean; error?: string } => {
    const users = getUsers()
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!user) {
      return { success: false, error: "Пользователь с таким email не найден" }
    }
    if (user.password !== password) {
      return { success: false, error: "Неверный пароль" }
    }
    setCurrentUser(user)
    setCurrentUserId(user.id)
    return { success: true }
  }, [])

  const adminLogin = useCallback((loginStr: string, password: string): { success: boolean; error?: string } => {
    if (loginStr === "Admin" && password === "Admin") {
      const adminUser: UserData = {
        id: "admin-root",
        name: "Admin",
        phone: "",
        email: "admin@freshmart.ru",
        password: "",
        role: "admin",
        orders: [],
      }
      setCurrentUser(adminUser)
      setCurrentUserId(adminUser.id)
      return { success: true }
    }
    return { success: false, error: "Неверный логин или пароль администратора" }
  }, [])

  const register = useCallback((data: Omit<UserData, "id" | "role" | "orders">): { success: boolean; error?: string } => {
    const users = getUsers()
    const exists = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase())
    if (exists) {
      return { success: false, error: "Пользователь с таким email уже зарегистрирован" }
    }
    const newUser: UserData = {
      ...data,
      id: generateId(),
      role: "user",
      orders: [],
    }
    users.push(newUser)
    saveUsers(users)
    setCurrentUser(newUser)
    setCurrentUserId(newUser.id)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    setCurrentUser(null)
    setCurrentUserId(null)
  }, [])

  const updateProfile = useCallback((data: { name: string; phone: string }) => {
    if (!currentUser || currentUser.role === "admin") return
    const updated = { ...currentUser, name: data.name, phone: data.phone }
    persistUser(updated)
  }, [currentUser, persistUser])

  const addOrder = useCallback((orderData: Omit<GlobalOrder, "id" | "date" | "status" | "userId" | "userName" | "phone" | "email">) => {
    if (!currentUser) return

    const orderId = generateId()

    const globalOrder: GlobalOrder = {
      id: orderId,
      userId: currentUser.id,
      userName: currentUser.name,
      phone: currentUser.phone,
      email: currentUser.email,
      address: orderData.address,
      products: orderData.products,
      totalPrice: orderData.totalPrice,
      paymentMethod: orderData.paymentMethod,
      comment: orderData.comment,
      status: "created",
      date: new Date().toISOString(),
    }

    // Save to global orders
    const orders = getOrders()
    orders.push(globalOrder)
    saveOrders(orders)

    // Save order ID to user
    if (currentUser.role === "user") {
      const updated = { ...currentUser, orders: [...currentUser.orders, orderId] }
      persistUser(updated)
    }
  }, [currentUser, persistUser])

  const getUserOrders = useCallback((): GlobalOrder[] => {
    if (!currentUser) return []
    const allOrders = getOrders()
    return allOrders
      .filter((o) => o.userId === currentUser.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [currentUser])

  const getAllOrders = useCallback((): GlobalOrder[] => {
    return getOrders().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [])

  const getAllUsers = useCallback((): UserData[] => {
    return getUsers()
  }, [])

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    const orders = getOrders()
    const idx = orders.findIndex((o) => o.id === orderId)
    if (idx >= 0) {
      orders[idx] = { ...orders[idx], status }
      saveOrders(orders)
    }
  }, [])

  const deleteOrder = useCallback((orderId: string) => {
    const orders = getOrders()
    saveOrders(orders.filter((o) => o.id !== orderId))
    // Also remove from user's order list
    const users = getUsers()
    const updatedUsers = users.map((u) => ({
      ...u,
      orders: u.orders.filter((id) => id !== orderId),
    }))
    saveUsers(updatedUsers)
  }, [])

  const getProductsCount = useCallback((): number => {
    try {
      const products = require("@/data/products.json")
      return products.length
    } catch {
      return 0
    }
  }, [])

  if (!loaded) return null

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        isAdmin: currentUser?.role === "admin",
        login,
        adminLogin,
        register,
        logout,
        updateProfile,
        addOrder,
        getUserOrders,
        getAllOrders,
        getAllUsers,
        updateOrderStatus,
        deleteOrder,
        getProductsCount,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
