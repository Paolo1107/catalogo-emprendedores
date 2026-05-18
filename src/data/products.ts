import type { Category, Product } from '../types/catalog'

export const business = {
  name: 'Catálogo Emprendedor',
  tagline: 'Productos seleccionados para comprar directo por WhatsApp',
  whatsapp: '5491123456789',
  instagram: '@catalogo.emprendedor',
}

export const categories: Category[] = [
  'Todos',
  'Ropa',
  'Calzado',
  'Cosmetica',
  'Accesorios',
  'Comida',
  'Servicios',
]

export const products: Product[] = [
  {
    id: 1,
    name: 'Camisa oversize lino crudo',
    category: 'Ropa',
    price: 34900,
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=80',
    description: 'Corte relajado, ideal media estacion.',
    badge: 'Mas pedido',
  },
  {
    id: 2,
    name: 'Zapatillas urbanas beige',
    category: 'Calzado',
    price: 58900,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
    description: 'Livianas, combinables y listas para todos los dias.',
  },
  {
    id: 3,
    name: 'Serum facial vitamina C',
    category: 'Cosmetica',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    description: 'Rutina diaria para luminosidad y textura pareja.',
    badge: 'Nuevo',
  },
  {
    id: 4,
    name: 'Aros dorados minimal',
    category: 'Accesorios',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
    description: 'Acero quirurgico, no se oxidan.',
  },
  {
    id: 5,
    name: 'Box alfajores artesanales',
    category: 'Comida',
    price: 9800,
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=80',
    description: 'Caja por 6 unidades surtidas.',
    badge: 'Promo',
  },
  {
    id: 6,
    name: 'Sesion de fotos producto',
    category: 'Servicios',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=900&q=80',
    description: 'Pack express para redes y catalogo.',
  },
  {
    id: 7,
    name: 'Jean recto azul vintage',
    category: 'Ropa',
    price: 42500,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80',
    description: 'Tiro alto con calce clasico.',
  },
  {
    id: 8,
    name: 'Sandalias cuero suela',
    category: 'Calzado',
    price: 39200,
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80',
    description: 'Hechas a mano, horma comoda.',
  },
]
