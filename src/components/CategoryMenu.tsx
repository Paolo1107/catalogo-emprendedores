import type { Category } from '../types/catalog'

type CategoryMenuProps = {
  categories: Category[]
  selectedCategory: Category
  onSelectCategory: (category: Category) => void
}

export function CategoryMenu({ categories, selectedCategory, onSelectCategory }: CategoryMenuProps) {
  return (
    <aside className="min-w-0 max-w-full lg:sticky lg:top-28 lg:self-start">
      <div className="w-full max-w-full overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/85 p-2.5 shadow-sm shadow-slate-200/60 backdrop-blur sm:p-3">
        <div className="px-2 pb-2.5">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-slate-400">Categorias</p>
          <p className="mt-1 hidden text-sm font-semibold leading-5 text-slate-500 lg:block">Filtra el catalogo por rubro.</p>
        </div>
        <div className="flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => {
            const isSelected = category === selectedCategory

            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`min-h-10 whitespace-nowrap rounded-2xl px-3.5 py-2.5 text-left text-sm font-bold transition lg:w-full ${
                  isSelected
                    ? 'bg-slate-950 text-white shadow-lg shadow-slate-950/15'
                    : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
