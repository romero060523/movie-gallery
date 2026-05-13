import Link from 'next/link'

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 border-b border-white/5"
      style={{ background: 'rgba(8,8,8,0.85)', backdropFilter: 'blur(20px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🎬</span>
          <span className="text-lg font-bold tracking-tight">
            Cine<span className="text-red-500">Search</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <NavLink href="/">Inicio</NavLink>
          <NavLink href="/search">Buscar</NavLink>
        </div>
      </div>
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-4 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-150"
    >
      {children}
    </Link>
  )
}
