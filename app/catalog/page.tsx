"use client"

import { useState, useMemo, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { PackageOpen } from "lucide-react"
import { CatalogFilters } from "@/components/catalog/catalog-filters"
import { ProductCard } from "@/components/product-card"
import { ProductCardSkeleton } from "@/components/product-card-skeleton"
import { useDebounce } from "@/hooks/use-debounce"
import productsData from "@/data/products.json"
import type { Product } from "@/context/cart-context"

const allProducts = productsData as Product[]
const PAGE_SIZE = 12

function CatalogContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "Все"

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState(initialCategory)
  const [sort, setSort] = useState("popular")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    setPage(1)
  }, [debouncedSearch, category, sort, minPrice, maxPrice])

  const filteredProducts = useMemo(() => {
    let result = [...allProducts]

    // Search
    if (debouncedSearch) {
      const lower = debouncedSearch.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(lower))
    }

    // Category
    if (category !== "Все") {
      result = result.filter((p) => p.category === category)
    }

    // Price range
    if (minPrice) {
      result = result.filter((p) => p.price >= Number(minPrice))
    }
    if (maxPrice) {
      result = result.filter((p) => p.price <= Number(maxPrice))
    }

    // Sort
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      default:
        result.sort((a, b) => b.popularity - a.popularity)
    }

    return result
  }, [debouncedSearch, category, sort, minPrice, maxPrice])

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE)
  const paginatedProducts = filteredProducts.slice(0, page * PAGE_SIZE)

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8 space-y-4">
          <div className="h-12 rounded-xl bg-muted animate-pulse" />
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-10 w-24 rounded-full bg-muted animate-pulse" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Каталог</h1>
        <p className="mt-1 text-muted-foreground">Все товары для вашего стола</p>
      </div>

      <CatalogFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
        minPrice={minPrice}
        onMinPriceChange={setMinPrice}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        totalResults={filteredProducts.length}
      />

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <PackageOpen className="mb-4 h-16 w-16 text-muted-foreground/40" />
          <h3 className="text-lg font-semibold text-foreground">Ничего не найдено</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Попробуйте изменить параметры поиска или фильтры
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {paginatedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index % PAGE_SIZE} />
            ))}
          </div>
          {page < totalPages && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setPage((p) => p + 1)}
                className="rounded-xl border bg-card px-8 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary hover:shadow-md"
              >
                Показать ещё
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  )
}
