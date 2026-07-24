import Link from 'next/link'
import Image from 'next/image'

/**
 * Cabecera compartida para las páginas internas (marketplace, auth, etc.).
 * La página de inicio (`/`) usa su propia barra de navegación.
 */
export default function SiteHeader({ showLogin = true }: { showLogin?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e3f2ea] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Socorristas Emocionales"
            width={34}
            height={34}
            className="rounded-full ring-1 ring-[#d5efe3]"
          />
          <span className="text-sm font-semibold tracking-wide text-[#064e3b]">
            Socorristas Emocionales
          </span>
        </Link>
        {showLogin && (
          <Link
            href="/login"
            className="text-sm font-semibold text-[#059669] transition-colors hover:text-[#047857]"
          >
            Iniciar sesión
          </Link>
        )}
      </div>
    </header>
  )
}
