'use client'

import { useState, useEffect } from 'react'
import type { MovieSummary, MovieDetail } from '@/types/movie'
import MovieCard from './MovieCard'
import MovieModal from './MovieModal'

export default function SearchSection() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<MovieSummary[]>([])
  const [selectedMovie, setSelectedMovie] = useState<MovieDetail | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      setError('')
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        const data = await res.json()
        if (data.Response === 'True') {
          setResults(data.Search)
        } else {
          setResults([])
          setError(data.Error || 'Sin resultados')
        }
      } catch {
        setError('Error al conectar con el servidor')
      } finally {
        setLoading(false)
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [query])

  const handleSelectMovie = async (id: string) => {
    setLoadingDetail(true)
    try {
      const res = await fetch(`/api/movie/${id}`)
      const data = await res.json()
      if (data.Response === 'True') setSelectedMovie(data)
    } catch {
      setError('Error al cargar el detalle')
    } finally {
      setLoadingDetail(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Barra de búsqueda */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-red-700 to-red-500 rounded-xl opacity-0 group-focus-within:opacity-40 blur transition-opacity duration-300" />
        <div className="relative flex items-center bg-zinc-900 border border-white/10 rounded-xl overflow-hidden focus-within:border-red-500/50 transition-colors">
          <svg className="w-5 h-5 text-zinc-500 ml-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca una película o serie..."
            className="w-full bg-transparent px-3 py-4 text-white placeholder-zinc-600 focus:outline-none text-base"
            autoFocus
          />
          {loading && (
            <div className="mr-4 w-4 h-4 border-2 border-zinc-600 border-t-red-500 rounded-full animate-spin flex-shrink-0" />
          )}
          {query && !loading && (
            <button
              onClick={() => setQuery('')}
              className="mr-4 text-zinc-600 hover:text-zinc-300 transition-colors text-lg"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Estado vacío */}
      {query.length < 2 && !loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <span className="text-6xl opacity-20">🎬</span>
          <p className="text-zinc-600 text-sm">Escribe al menos 2 caracteres para buscar</p>
        </div>
      )}

      {/* Skeleton loaders */}
      {loading && (
        <div>
          <div className="h-4 w-40 skeleton rounded mb-4" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] skeleton rounded-xl" />
            ))}
          </div>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="flex flex-col items-center py-16 gap-3">
          <span className="text-4xl">🔍</span>
          <p className="text-zinc-500 text-sm">{error}</p>
        </div>
      )}

      {/* Resultados */}
      {!loading && results.length > 0 && (
        <div>
          <p className="text-zinc-600 text-xs mb-4">
            {results.length} resultado{results.length !== 1 ? 's' : ''} para{' '}
            <span className="text-zinc-300 font-medium">"{query}"</span>
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {results.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} onClick={handleSelectMovie} />
            ))}
          </div>
        </div>
      )}

      {/* Loading detail spinner */}
      {loadingDetail && (
        <div className="fixed inset-0 z-40 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-2 border-zinc-700 border-t-red-500 rounded-full animate-spin" />
            <p className="text-zinc-400 text-sm">Cargando...</p>
          </div>
        </div>
      )}

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  )
}
