import { business } from '../data/products'
import { createWhatsAppLink } from '../utils/whatsapp'

export function FloatingWhatsApp() {
  return (
    <a
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 max-w-[calc(100vw-2rem)] items-center justify-center rounded-full bg-emerald-600 text-sm font-extrabold text-white shadow-xl shadow-emerald-600/25 ring-4 ring-white transition hover:-translate-y-1 hover:bg-emerald-700 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3"
      href={createWhatsAppLink(business.whatsapp, 'Hola! Quiero recibir mas informacion del catalogo.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp"
    >
      <span aria-hidden="true">WA</span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
