export type SortOption = 
  | 'featured' 
  | 'price-asc' 
  | 'price-desc' 
  | 'rating' 
  | 'newest'

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
  brand?: string
  stock?: number
  sizes?: string[]
  colors?: string[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface FilterState {
  category: string
  minPrice: number
  maxPrice: number
  minRating: number
  sortBy: SortOption
  searchQuery: string
  viewMode: 'grid' | 'list'
  brand: string
  size: string
  color: string
}
