export interface MovieSummary {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

export interface MovieDetail {
  imdbID: string
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  Poster: string
  imdbRating: string
  imdbVotes: string
  Type: string
  totalSeasons?: string
  Response: string
  Error?: string
}

export interface SearchResponse {
  Search: MovieSummary[]
  totalResults: string
  Response: string
  Error?: string
}
