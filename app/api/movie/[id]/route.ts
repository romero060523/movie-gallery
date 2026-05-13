import { NextRequest, NextResponse } from 'next/server'
import { getMovieById } from '@/lib/omdb'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // En Next.js 16, params es una Promise
  const { id } = await params

  try {
    const data = await getMovieById(id)
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ Response: 'False', Error: 'Error interno' }, { status: 500 })
  }
}
