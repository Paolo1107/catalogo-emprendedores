import type { Product } from '../types/catalog'

export function createWhatsAppLink(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function createProductMessage(product: Product) {
  return `Hola! Quiero consultar por ${product.name} (${product.category}) que vi en el catalogo.`
}

export function formatARS(price: number) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}
