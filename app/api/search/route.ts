import { NextRequest, NextResponse } from 'next/server'
import { searchMovies } from '@/lib/omdb'

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')

  if (!query || query.trim().length < 2) {
    return NextResponse.json({ Response: 'False', Error: 'Query muy corta' }, { status: 400 })
  }

  try {
    const data = await searchMovies(query)
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ Response: 'False', Error: 'Error interno' }, { status: 500 })
  }
}
