import { business } from '../data/products'
import type { Product } from '../types/catalog'
import { createProductMessage, createWhatsAppLink, formatARS } from '../utils/whatsapp'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full min-w-0 max-w-full flex-col overflow-hidden rounded-[1.5rem] border border-white/80 bg-white shadow-sm shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-300/50">
      <div className="relative h-48 max-w-full overflow-hidden bg-slate-100 sm:aspect-[5/4] sm:h-auto">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/45 to-transparent" />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-slate-950 shadow-md shadow-slate-950/10">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">{product.category}</p>
          <h3 className="mt-2 text-lg font-extrabold leading-tight text-slate-950 sm:text-xl">{product.name}</h3>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-500">{product.description}</p>
        </div>

        <div className="mt-auto flex min-w-0 flex-col gap-3 pt-4">
          <strong className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{formatARS(product.price)}</strong>
          <a
            className="inline-flex min-h-10 max-w-full items-center justify-center rounded-2xl bg-emerald-600 px-4 py-2.5 text-center text-sm font-bold text-white shadow-md shadow-emerald-600/15 transition hover:bg-emerald-700 sm:rounded-full"
            href={createWhatsAppLink(business.whatsapp, createProductMessage(product))}
            target="_blank"
            rel="noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </article>
  )
}
