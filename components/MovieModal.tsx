'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import type { MovieDetail } from '@/types/movie'

interface Props {
  movie: MovieDetail
  onClose: () => void
}

export default function MovieModal({ movie, onClose }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  const hasPoster = movie.Poster && movie.Poster !== 'N/A'
  const rating = parseFloat(movie.imdbRating)
  const ratingColor = rating >= 7.5 ? 'text-green-400' : rating >= 6 ? 'text-yellow-400' : 'text-red-400'

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-2xl bg-zinc-950 sm:rounded-2xl overflow-hidden border border-white/10 max-h-[95vh] sm:max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header con poster de fondo desenfocado */}
        <div className="relative h-44 flex-shrink-0 overflow-hidden">
          {hasPoster && (
            <>
              <Image
                src={movie.Poster}
                alt=""
                fill
                className="object-cover scale-110 blur-sm brightness-50"
                sizes="672px"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950" />
            </>
          )}
          {!hasPoster && <div className="absolute inset-0 bg-zinc-900" />}

          {/* Botón cerrar */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-black/80 transition-all"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>

        {/* Contenido con scroll */}
        <div className="overflow-y-auto flex-1">
          <div className="flex gap-4 px-5 -mt-16 relative z-10">
            {/* Poster */}
            <div className="relative w-24 h-36 flex-shrink-0 rounded-lg overflow-hidden border border-white/10 shadow-2xl">
              {hasPoster ? (
                <Image src={movie.Poster} alt={movie.Title} fill className="object-cover" sizes="96px" />
              ) : (
                <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-3xl">🎬</div>
              )}
            </div>

            {/* Título y rating */}
            <div className="pt-16 pb-2 min-w-0">
              <h2 className="text-lg font-bold text-white leading-tight line-clamp-2">{movie.Title}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-sm font-bold ${ratingColor}`}>★ {movie.imdbRating}</span>
                <span className="text-zinc-600 text-xs">({movie.imdbVotes})</span>
              </div>
            </div>
          </div>

          <div className="px-5 pt-4 pb-6 space-y-5">
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {[movie.Year, movie.Rated, movie.Runtime].map((b) =>
                b && b !== 'N/A' ? (
                  <span key={b} className="text-xs bg-white/5 border border-white/10 text-zinc-300 px-2.5 py-1 rounded-full">
                    {b}
                  </span>
                ) : null
              )}
              {movie.Type === 'series' && movie.totalSeasons && (
                <span className="text-xs bg-white/5 border border-white/10 text-zinc-300 px-2.5 py-1 rounded-full">
                  {movie.totalSeasons} temp.
                </span>
              )}
            </div>

            {/* Géneros */}
            <div className="flex flex-wrap gap-1.5">
              {movie.Genre.split(',').map((g) => (
                <span key={g} className="text-xs bg-red-950/60 text-red-300 border border-red-800/40 px-2.5 py-1 rounded-full">
                  {g.trim()}
                </span>
              ))}
            </div>

            {/* Sinopsis */}
            <p className="text-zinc-300 text-sm leading-relaxed">{movie.Plot}</p>

            {/* Detalles */}
            <div className="space-y-2.5 border-t border-white/5 pt-4">
              <Detail label="Director" value={movie.Director} />
              <Detail label="Reparto" value={movie.Actors} />
              <Detail label="País" value={movie.Country} />
              <Detail label="Idioma" value={movie.Language} />
              {movie.Awards && movie.Awards !== 'N/A' && (
                <Detail label="Premios" value={movie.Awards} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3 text-sm">
      <span className="text-zinc-600 w-16 flex-shrink-0">{label}</span>
      <span className="text-zinc-300">{value}</span>
    </div>
  )
}
