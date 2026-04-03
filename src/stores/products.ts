import { defineStore } from 'pinia'
import type { Product, FilterState, SortOption } from '../types/product'
import { productService } from '../services/api'

export const useProductsStore = defineStore('products', {
  state: () => ({
    allProducts: [] as Product[],
    categories: [] as string[],
    isLoading: false,
    error: null as string | null,
    filters: {
      category: 'all',
      minPrice: 0,
      maxPrice: 1000,
      minRating: 0,
      sortBy: 'featured',
      searchQuery: '',
      viewMode: 'grid',
      brand: 'all',
      size: 'all',
      color: 'all',
    } as FilterState,
    currentPage: 0,
    itemsPerPage: 12,
  }),

  getters: {
    filteredProducts(state): Product[] {
      let results = [...state.allProducts]

      // 1. Filter by category
      if (state.filters.category !== 'all') {
        results = results.filter(p => p.category === state.filters.category)
      }

      // 2. Filter by brand
      if (state.filters.brand !== 'all') {
        results = results.filter(p => !p.brand || p.brand === state.filters.brand)
      }

      // 3. Filter by size
      if (state.filters.size !== 'all') {
        results = results.filter(p => !p.sizes || p.sizes.includes(state.filters.size))
      }

      // 4. Filter by color
      if (state.filters.color !== 'all') {
        results = results.filter(p => !p.colors || p.colors.includes(state.filters.color))
      }

      // 5. Filter by price range
      results = results.filter(p => p.price >= state.filters.minPrice && p.price <= state.filters.maxPrice)

      // 6. Filter by minRating
      results = results.filter(p => p.rating.rate >= state.filters.minRating)

      // 7. Filter by searchQuery
      if (state.filters.searchQuery) {
        const query = state.filters.searchQuery.toLowerCase()
        results = results.filter(p => p.title.toLowerCase().includes(query))
      }

      // 5. Sort
      switch (state.filters.sortBy) {
        case 'price-asc':
          results.sort((a, b) => a.price - b.price)
          break
        case 'price-desc':
          results.sort((a, b) => b.price - a.price)
          break
        case 'rating':
          results.sort((a, b) => b.rating.rate - a.rating.rate)
          break
        case 'newest':
          // Mocking "newest" by reversing or using ID
          results.sort((a, b) => b.id - a.id)
          break
        default:
          // Featured / Default
          break
      }

      return results
    },

    totalResults(): number {
      return this.filteredProducts.length
    },

    totalPages(): number {
      return Math.ceil(this.totalResults / this.itemsPerPage)
    },

    currentPageProducts(): Product[] {
      const start = this.currentPage * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredProducts.slice(start, end)
    },

    hasActiveFilters(state): boolean {
      return (
        state.filters.category !== 'all' ||
        state.filters.brand !== 'all' ||
        state.filters.size !== 'all' ||
        state.filters.color !== 'all' ||
        state.filters.minPrice > 0 ||
        state.filters.maxPrice < 1000 ||
        state.filters.minRating > 0 ||
        state.filters.searchQuery !== ''
      )
    }
  },

  actions: {
    async fetchProducts() {
      try {
        const response = await productService.getAll()
        const mockBrands = ['Nike', 'Adidas', 'New Balance', 'Puma', 'Uniqlo', 'Zara', 'H&M']
        const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']
        const allColors = ['Black', 'White', 'Red', 'Blue', 'Aqua', 'Orange']
        
        this.allProducts = response.data.map((p, index) => ({
          ...p,
          brand: p.category.includes('clothing') 
            ? mockBrands[index % mockBrands.length] 
            : p.category.includes('jewelery') ? 'Tiffany' : 'Apple',
          stock: Math.floor(Math.random() * 48) + 2,
          sizes: p.category.includes('clothing') ? [allSizes[(index * 2) % allSizes.length], allSizes[(index * 3 + 1) % allSizes.length]] : undefined,
          colors: [allColors[index % allColors.length], allColors[(index + 2) % allColors.length]]
        }))
      } catch (err) {
        console.warn('API Fetch failed (CORS?), using local mock data instead.')
        // Local Mock Data Matching Stella Reference
        const mockProducts: Product[] = [
          {
            id: 1,
            title: 'Shirt Soft Cotton',
            price: 40.00,
            description: 'Premium soft cotton shirt',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400',
            brand: 'Uniqlo',
            stock: 12,
            sizes: ['S', 'M', 'L'],
            colors: ['Blue', 'White'],
            rating: { rate: 4.5, count: 120 }
          },
          {
            id: 2,
            title: 'Zip Up Neck Shirt',
            price: 40.00,
            description: 'Half-zip comfortable sweater',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=400',
            brand: 'Uniqlo',
            stock: 8,
            sizes: ['M', 'L'],
            colors: ['Black', 'Red'],
            rating: { rate: 4.8, count: 85 }
          },
          {
            id: 3,
            title: 'Classic Long Sleeve',
            price: 40.00,
            description: 'Timeless long sleeve shirt',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400',
            brand: 'Uniqlo',
            stock: 5,
            sizes: ['XS', 'S', 'M'],
            colors: ['White', 'Black'],
            rating: { rate: 4.2, count: 210 }
          },
          {
            id: 4,
            title: 'Linen Blend T-Shirt',
            price: 35.00,
            description: 'Breathable linen blend',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=400',
            brand: 'Uniqlo',
            stock: 20,
            sizes: ['L', 'XL', 'XXL'],
            colors: ['Black', 'Aqua'],
            rating: { rate: 4.6, count: 45 }
          },
           {
            id: 5,
            title: 'Slim Fit Chinos',
            price: 55.00,
            description: 'Versatile slim fit chinos',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=400',
            brand: 'Nike',
            stock: 3,
            sizes: ['M', 'L'],
            colors: ['Blue'],
            rating: { rate: 4.9, count: 32 }
          },
          {
            id: 6,
            title: 'Performance Tracksuit',
            price: 85.00,
            description: 'Breathable athletic wear',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=400',
            brand: 'Adidas',
            stock: 14,
            sizes: ['S', 'M', 'L'],
            colors: ['Black', 'White', 'Blue'],
            rating: { rate: 4.7, count: 78 }
          },
          {
            id: 7,
            title: 'Oversized Graphic Tee',
            price: 25.00,
            description: 'Trendy casual graphic t-shirt',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&q=80&w=400',
            brand: 'Puma',
            stock: 35,
            sizes: ['M', 'L', 'XL'],
            colors: ['White', 'Yellow'],
            rating: { rate: 4.4, count: 156 }
          },
          {
            id: 8,
            title: 'Casual Denim Jacket',
            price: 95.00,
            description: 'Classic blue denim jacket',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0eb?auto=format&fit=crop&q=80&w=400',
            brand: 'Apple', // Just generic string since it is an assigned brand
            stock: 7,
            sizes: ['S', 'M'],
            colors: ['Blue'],
            rating: { rate: 4.8, count: 202 }
          },
          {
            id: 9,
            title: 'Running Shorts',
            price: 30.00,
            description: 'Lightweight performance shorts',
            category: "men's clothing",
            image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&q=80&w=400',
            brand: 'Nike',
            stock: 40,
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Black', 'Red'],
            rating: { rate: 4.6, count: 312 }
          },
          {
            id: 10,
            title: 'Knit Wool Sweater',
            price: 110.00,
            description: 'Warm and comfortable winter sweater',
            category: "women's clothing",
            image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=400',
            brand: 'Zara',
            stock: 18,
            sizes: ['XS', 'S', 'M'],
            colors: ['White', 'Peach'],
            rating: { rate: 4.9, count: 88 }
          },
          {
            id: 11,
            title: 'Elegant Silk Blouse',
            price: 75.00,
            description: 'Smooth silk evening blouse',
            category: "women's clothing",
            image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&q=80&w=400',
            brand: 'H&M',
            stock: 22,
            sizes: ['S', 'M', 'L'],
            colors: ['Pink', 'White'],
            rating: { rate: 4.7, count: 145 }
          },
          {
            id: 12,
            title: 'High-Waist Jeans',
            price: 65.00,
            description: 'Vintage wash high-waist jeans',
            category: "women's clothing",
            image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=400',
            brand: 'Uniqlo',
            stock: 15,
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Blue', 'Black'],
            rating: { rate: 4.5, count: 280 }
          },
          {
            id: 13,
            title: 'Minimalist Gold Ring',
            price: 120.00,
            description: '14k solid gold band',
            category: 'jewelery',
            image: 'https://images.unsplash.com/photo-1605100804763-247f67b454e4?auto=format&fit=crop&q=80&w=400',
            brand: 'Tiffany',
            stock: 5,
            sizes: ['6', '7', '8'],
            colors: ['Yellow'],
            rating: { rate: 4.9, count: 42 }
          },
          {
            id: 14,
            title: 'Leather Crossbody Bag',
            price: 150.00,
            description: 'Genuine leather everyday bag',
            category: "women's clothing",
            image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=400',
            brand: 'Zara',
            stock: 9,
            sizes: ['One Size'],
            colors: ['Black', 'Orange'],
            rating: { rate: 4.6, count: 95 }
          }
        ]
        this.allProducts = mockProducts
        this.error = null // Clear error since we have a fallback
      }
    },

    async fetchCategories() {
      try {
        const response = await productService.getCategories()
        this.categories = response.data
      } catch (err) {
        console.error('Failed to fetch categories', err)
      }
    },

    setCategory(cat: string) {
      this.filters.category = cat
      this.currentPage = 0
    },

    setSearch(query: string) {
      this.filters.searchQuery = query
      this.currentPage = 0
    },

    setPriceRange(min: number, max: number) {
      this.filters.minPrice = min
      this.filters.maxPrice = max
      this.currentPage = 0
    },

    setRating(rating: number) {
      this.filters.minRating = rating
      this.currentPage = 0
    },

    setSortBy(sort: SortOption) {
      this.filters.sortBy = sort
    },

    setPage(page: number) {
      this.currentPage = page
    },

    setBrand(brand: string) {
      this.filters.brand = brand
      this.currentPage = 0
    },

    setSize(size: string) {
      this.filters.size = size
      this.currentPage = 0
    },

    setColor(color: string) {
      this.filters.color = color
      this.currentPage = 0
    },

    resetFilters() {
      this.filters = {
        ...this.filters,
        category: 'all',
        brand: 'all',
        size: 'all',
        color: 'all',
        minPrice: 0,
        maxPrice: 1000,
        minRating: 0,
        sortBy: 'featured',
        searchQuery: '',
      }
      this.currentPage = 0
    },

    toggleViewMode() {
      this.filters.viewMode = this.filters.viewMode === 'grid' ? 'list' : 'grid'
    },

    setLoading(value: boolean) {
      this.isLoading = value
    }
  }
})
