import { business } from '../data/products'

export function Footer() {
  return (
    <footer className="max-w-full bg-white/55 px-4 py-7 text-center text-sm text-slate-500 backdrop-blur">
      <p className="font-extrabold text-slate-800">{business.name}</p>
      <p className="mt-1">Ventas por WhatsApp e Instagram {business.instagram}</p>
    </footer>
  )
}
