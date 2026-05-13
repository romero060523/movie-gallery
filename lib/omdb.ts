import type { MovieDetail, SearchResponse } from '@/types/movie'

const API_KEY = process.env.OMDB_API_KEY
const BASE_URL = 'https://www.omdbapi.com'

export async function searchMovies(query: string): Promise<SearchResponse> {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Error al conectar con OMDb')
  return res.json()
}

export async function getMovieById(id: string): Promise<MovieDetail> {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${id}&plot=full`)
  if (!res.ok) throw new Error('Error al obtener la película')
  return res.json()
}

export async function getPopularMovies(): Promise<SearchResponse> {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&s=avengers`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error('Error al obtener películas populares')
  return res.json()
}
