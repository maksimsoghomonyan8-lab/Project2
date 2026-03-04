"use client"

import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react"

export interface Product {
  id: number
  name: string
  price: number
  category: string
  weight: string
  image: string
  popularity: number
}

export interface CartItem extends Product {
  quantity: number
}

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "INCREASE_QUANTITY"; payload: number }
  | { type: "DECREASE_QUANTITY"; payload: number }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] }

interface CartContextType {
  cartItems: CartItem[]
  totalPrice: number
  totalQuantity: number
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void
  increaseQuantity: (id: number) => void
  decreaseQuantity: (id: number) => void
  clearCart: () => void
  isInCart: (id: number) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.items.find((item) => item.id === action.payload.id)
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        }
      }
      return { items: [...state.items, { ...action.payload, quantity: 1 }] }
    }
    case "REMOVE_FROM_CART":
      return { items: state.items.filter((item) => item.id !== action.payload) }
    case "INCREASE_QUANTITY":
      return {
        items: state.items.map((item) =>
          item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
        ),
      }
    case "DECREASE_QUANTITY":
      return {
        items: state.items
          .map((item) =>
            item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0),
      }
    case "CLEAR_CART":
      return { items: [] }
    case "LOAD_CART":
      return { items: action.payload }
    default:
      return state
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  useEffect(() => {
    try {
      const stored = localStorage.getItem("fresh-cart")
      if (stored) {
        dispatch({ type: "LOAD_CART", payload: JSON.parse(stored) })
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("fresh-cart", JSON.stringify(state.items))
  }, [state.items])

  const totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0)

  const addToCart = (product: Product) => dispatch({ type: "ADD_TO_CART", payload: product })
  const removeFromCart = (id: number) => dispatch({ type: "REMOVE_FROM_CART", payload: id })
  const increaseQuantity = (id: number) => dispatch({ type: "INCREASE_QUANTITY", payload: id })
  const decreaseQuantity = (id: number) => dispatch({ type: "DECREASE_QUANTITY", payload: id })
  const clearCart = () => dispatch({ type: "CLEAR_CART" })
  const isInCart = (id: number) => state.items.some((item) => item.id === id)

  return (
    <CartContext.Provider
      value={{
        cartItems: state.items,
        totalPrice,
        totalQuantity,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
