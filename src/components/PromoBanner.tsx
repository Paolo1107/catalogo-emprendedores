export function PromoBanner() {
  return (
    <section className="max-w-full overflow-hidden rounded-[1.75rem] bg-slate-950 text-white shadow-xl shadow-slate-950/15">
      <div className="relative isolate grid min-w-0 gap-5 px-5 py-6 sm:px-7 sm:py-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center lg:px-8">
        <div className="absolute -right-12 -top-20 -z-10 h-56 w-56 rounded-full bg-emerald-400/35 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-orange-400/25 blur-3xl" />

        <div className="min-w-0 max-w-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-emerald-200 ring-1 ring-white/10">
            Promo semanal
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">Tu vidriera profesional, lista para vender por WhatsApp.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            Un catalogo mobile-first para mostrar productos, filtrar rubros y convertir consultas sin carrito ni pagos complejos.
          </p>
          <div className="mt-4 grid min-w-0 grid-cols-3 gap-2 text-center sm:max-w-md">
            <div className="rounded-2xl bg-white/10 px-3 py-2.5 ring-1 ring-white/10">
              <strong className="block text-base font-extrabold">8</strong>
              <span className="text-xs font-bold text-slate-300">productos</span>
            </div>
            <div className="rounded-2xl bg-white/10 px-3 py-2.5 ring-1 ring-white/10">
              <strong className="block text-base font-extrabold">6</strong>
              <span className="text-xs font-bold text-slate-300">rubros</span>
            </div>
            <div className="rounded-2xl bg-emerald-500 px-3 py-2.5 text-white">
              <strong className="block text-base font-extrabold">WA</strong>
              <span className="text-xs font-bold">directo</span>
            </div>
          </div>
        </div>

        <div className="hidden rounded-[1.5rem] bg-white/10 p-2.5 ring-1 ring-white/10 lg:block">
          <div className="rounded-[1.15rem] bg-white p-4 text-slate-950 shadow-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">Consulta rapida</p>
            <p className="mt-2 text-xl font-extrabold leading-tight">Camisa oversize lino crudo</p>
            <p className="mt-3 text-sm font-semibold text-slate-500">Hola! Quiero consultar disponibilidad y talles.</p>
            <div className="mt-4 rounded-2xl bg-emerald-600 px-4 py-2.5 text-center text-sm font-bold text-white">Enviar WhatsApp</div>
          </div>
        </div>
      </div>
    </section>
  )
}
