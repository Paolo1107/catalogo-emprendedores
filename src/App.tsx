import { useState } from 'react'
import { CategoryMenu } from './components/CategoryMenu'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ProductGrid } from './components/ProductGrid'
import { PromoBanner } from './components/PromoBanner'
import { business, categories, products } from './data/products'
import type { Category } from './types/catalog'

function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos')
  const [search, setSearch] = useState('')

  const normalizedSearch = search.trim().toLowerCase()
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory
    const matchesSearch =
      normalizedSearch.length === 0 ||
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.category.toLowerCase().includes(normalizedSearch) ||
      product.description.toLowerCase().includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen max-w-full overflow-x-hidden bg-[radial-gradient(circle_at_top_left,#fff7ed_0,#f8fafc_34%,#eef2ff_100%)] text-slate-900">
      <Header search={search} onSearchChange={setSearch} />

      <main className="mx-auto w-full max-w-7xl overflow-x-hidden px-4 py-4 pb-20 sm:px-6 sm:py-7 lg:px-8">
        <section className="grid min-w-0 gap-4 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-7">
          <CategoryMenu categories={categories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

          <div className="min-w-0 space-y-4 sm:space-y-6">
            <PromoBanner />

            <section className="flex min-w-0 flex-col gap-3 rounded-[1.5rem] border border-white/80 bg-white/80 p-4 shadow-sm shadow-slate-200/60 backdrop-blur sm:flex-row sm:items-end sm:justify-between sm:p-5">
              <div className="min-w-0">
                <p className="text-sm font-bold text-emerald-700">{business.tagline}</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Productos destacados</h2>
              </div>
              <p className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-600">
                {filteredProducts.length} de {products.length} publicados
              </p>
            </section>

            <ProductGrid products={filteredProducts} />
          </div>
        </section>
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  )
}

export default App
