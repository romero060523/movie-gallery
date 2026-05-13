import SearchSection from '@/components/SearchSection'

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Buscar</h1>
        <p className="text-zinc-600 text-sm mt-1">
          Resultados en tiempo real · <span className="text-zinc-500">CSR</span>
        </p>
      </div>
      <SearchSection />
    </div>
  )
}
