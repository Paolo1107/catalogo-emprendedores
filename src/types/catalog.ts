export type Category = 'Todos' | 'Ropa' | 'Calzado' | 'Cosmetica' | 'Accesorios' | 'Comida' | 'Servicios'

export type Product = {
  id: number
  name: string
  category: Exclude<Category, 'Todos'>
  price: number
  image: string
  description: string
  badge?: string
}
