import { business } from '../data/products'
import { createWhatsAppLink } from '../utils/whatsapp'

type HeaderProps = {
  search: string
  onSearchChange: (value: string) => void
}

export function Header({ search, onSearchChange }: HeaderProps) {
  return (
    <header className="z-30 max-w-full border-b border-white/70 bg-white/85 shadow-sm shadow-slate-200/40 backdrop-blur-xl lg:sticky lg:top-0">
      <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-xs font-extrabold text-white shadow-md shadow-slate-950/10 sm:h-11 sm:w-11 sm:text-sm">
            CE
          </div>
          <div className="min-w-0">
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-emerald-700">Tienda online</p>
            <h1 className="truncate text-xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{business.name}</h1>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center lg:min-w-[580px]">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Buscar productos</span>
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 pr-11 text-sm font-medium text-slate-900 shadow-inner shadow-slate-100 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 sm:h-12 sm:rounded-full"
              placeholder="Buscar ropa, comida, servicios..."
              type="search"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base text-slate-400">⌕</span>
          </label>

          <a
            className="inline-flex h-10 items-center justify-center rounded-2xl bg-emerald-600 px-4 text-sm font-bold text-white shadow-md shadow-emerald-600/15 transition hover:-translate-y-0.5 hover:bg-emerald-700 sm:h-11 sm:rounded-full sm:px-5"
            href={createWhatsAppLink(business.whatsapp, 'Hola! Quiero hacer una consulta desde el catalogo.')}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
