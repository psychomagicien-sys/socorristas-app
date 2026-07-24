'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'

export default function RestablecerPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [linkInvalid, setLinkInvalid] = useState(false)
  const [loading, setLoading] = useState(false)

  // Le client doit exister dès l'arrivée sur la page : c'est lui qui échange
  // le ?code= du lien email contre une session (detectSessionInUrl).
  useEffect(() => {
    createClient()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password })

    if (error) {
      if (error.message.toLowerCase().includes('session')) {
        setLinkInvalid(true)
      } else {
        setError('No se pudo guardar la contraseña. Inténtalo de nuevo.')
      }
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="relative flex min-h-screen flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(5,150,105,0.10) 0%, transparent 55%)',
        }}
      />
      <div className="relative w-full max-w-sm">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Socorristas Emocionales"
            width={40}
            height={40}
            className="rounded-full ring-1 ring-[#d5efe3]"
          />
          <span className="text-sm font-semibold tracking-wide text-[#064e3b]">
            Socorristas Emocionales
          </span>
        </Link>

        <div className="rounded-3xl border border-[#dcf0e6] bg-white p-8 shadow-[0_8px_40px_rgba(5,150,105,0.10)]">
          <h1 className="font-display mb-1 text-2xl font-bold text-[#064e3b]">Nueva contraseña</h1>
          <p className="mb-8 text-sm text-stone-500">
            Elige una nueva contraseña para tu cuenta.
          </p>

          {linkInvalid ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
              El enlace no es válido o ha caducado.{' '}
              <Link href="/recuperar" className="font-semibold underline">
                Solicita uno nuevo
              </Link>
              .
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-stone-700">Nueva contraseña</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-stone-200 bg-[#fbfdfc] px-4 py-2.5 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
                />
                <p className="mt-1 text-xs text-stone-400">Mínimo 6 caracteres.</p>
              </div>

              {error && <p className="text-sm text-rose-600">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857] disabled:opacity-50"
              >
                {loading ? 'Guardando…' : 'Guardar contraseña'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
