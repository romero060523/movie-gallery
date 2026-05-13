import Link from 'next/link'
import { getPopularMovies } from '@/lib/omdb'
import MovieCard from '@/components/MovieCard'

export default async function HomePage() {
  const data = await getPopularMovies()
  const movies = data.Response === 'True' ? data.Search : []

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
          <span className="inline-block text-xs font-medium text-red-400 border border-red-500/30 bg-red-950/30 px-3 py-1 rounded-full mb-6">
            Powered by OMDb API
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6 leading-none">
            Tu universo
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #ef4444, #dc2626, #b91c1c)' }}
            >
              cinematográfico
            </span>
          </h1>
          <p className="text-zinc-400 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Busca entre miles de películas y series. Descubre detalles, reparto y calificaciones.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/search"
              className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-red-900/40 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Buscar ahora
            </Link>
          </div>
        </div>
      </section>

      {/* Películas populares (SSR) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Destacadas</h2>
            <p className="text-zinc-600 text-xs mt-0.5">Renderizado en servidor (SSR)</p>
          </div>
          <span className="text-xs bg-zinc-900 border border-white/5 text-zinc-500 px-3 py-1 rounded-full">
            SSR
          </span>
        </div>

        {movies.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-zinc-800 rounded-2xl">
            <p className="text-zinc-600 text-sm">
              No se pudieron cargar las películas.
              <br />
              Verifica tu <code className="text-zinc-400">OMDB_API_KEY</code> en <code className="text-zinc-400">.env.local</code>
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
