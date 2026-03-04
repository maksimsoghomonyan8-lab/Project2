"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const categories = [
  "Все",
  "Овощи",
  "Фрукты",
  "Молочные продукты",
  "Мясо",
  "Напитки",
  "Бакалея",
]

interface CatalogFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  category: string
  onCategoryChange: (value: string) => void
  sort: string
  onSortChange: (value: string) => void
  minPrice: string
  onMinPriceChange: (value: string) => void
  maxPrice: string
  onMaxPriceChange: (value: string) => void
  totalResults: number
}

export function CatalogFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  totalResults,
}: CatalogFiltersProps) {
  const hasActiveFilters = search || category !== "Все" || minPrice || maxPrice

  const clearFilters = () => {
    onSearchChange("")
    onCategoryChange("Все")
    onMinPriceChange("")
    onMaxPriceChange("")
  }

  return (
    <div className="mb-8 space-y-4">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Поиск товаров..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-12 rounded-xl border-border bg-card pl-11 text-base"
        />
        {search && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all",
              category === cat
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-primary/5"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort and Price filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <SlidersHorizontal className="h-4 w-4" />
          <span>Фильтры:</span>
        </div>
        <Select value={sort} onValueChange={onSortChange}>
          <SelectTrigger className="h-10 w-[180px] rounded-lg border-border bg-card">
            <SelectValue placeholder="Сортировка" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">По популярности</SelectItem>
            <SelectItem value="price-asc">Сначала дешёвые</SelectItem>
            <SelectItem value="price-desc">Сначала дорогие</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Цена от"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            className="h-10 w-28 rounded-lg border-border bg-card text-sm"
          />
          <span className="text-muted-foreground">-</span>
          <Input
            type="number"
            placeholder="Цена до"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            className="h-10 w-28 rounded-lg border-border bg-card text-sm"
          />
        </div>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-10 gap-1 text-muted-foreground">
            <X className="h-3.5 w-3.5" />
            Сбросить
          </Button>
        )}

        <span className="ml-auto text-sm text-muted-foreground">
          {totalResults}{" "}
          {totalResults === 1 ? "товар" : totalResults < 5 ? "товара" : "товаров"}
        </span>
      </div>
    </div>
  )
}
