import type { Product } from '../types/catalog'
import { ProductCard } from './ProductCard'

type ProductGridProps = {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="max-w-full rounded-[2rem] border border-dashed border-slate-300 bg-white/85 p-8 text-center shadow-sm shadow-slate-200/70 backdrop-blur">
        <h3 className="text-xl font-black text-slate-950">No encontramos productos</h3>
        <p className="mt-2 text-sm text-slate-500">Proba con otra busqueda o categoria.</p>
      </div>
    )
  }

  return (
    <section className="grid w-full min-w-0 max-w-full items-stretch gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  )
}
