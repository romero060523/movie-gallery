'use client'

import Image from 'next/image'
import type { MovieSummary } from '@/types/movie'

interface Props {
  movie: MovieSummary
  onClick?: (id: string) => void
}

export default function MovieCard({ movie, onClick }: Props) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    <div
      onClick={() => onClick?.(movie.imdbID)}
      className={`group relative rounded-xl overflow-hidden aspect-[2/3] bg-zinc-900 border border-white/5 transition-all duration-300 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-950/50 hover:-translate-y-1 ${onClick ? 'cursor-pointer' : ''}`}
    >
      {hasPoster ? (
        <Image
          src={movie.Poster}
          alt={movie.Title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-900 text-zinc-700">
          <span className="text-5xl">🎬</span>
          <span className="text-xs">Sin imagen</span>
        </div>
      )}

      {/* Badge de tipo */}
      <span className="absolute top-2 left-2 text-xs font-medium bg-black/60 backdrop-blur-sm text-zinc-300 px-2 py-0.5 rounded-full capitalize border border-white/10">
        {movie.Type === 'series' ? 'Serie' : movie.Type === 'movie' ? 'Película' : movie.Type}
      </span>

      {/* Overlay con título — visible siempre en mobile, al hover en desktop */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent pt-8 pb-3 px-3 translate-y-1 opacity-90 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <p className="text-white text-xs font-semibold leading-tight line-clamp-2">
          {movie.Title}
        </p>
        <p className="text-zinc-400 text-xs mt-0.5">{movie.Year}</p>
      </div>
    </div>
  )
}
