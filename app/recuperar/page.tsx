'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'

export default function RecuperarPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/restablecer`,
    })

    if (error) {
      setError('No se pudo enviar el correo. Inténtalo de nuevo en unos minutos.')
      setLoading(false)
      return
    }

    setSent(true)
    setLoading(false)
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
          <h1 className="font-display mb-1 text-2xl font-bold text-[#064e3b]">Recuperar contraseña</h1>
          <p className="mb-8 text-sm text-stone-500">
            Escribe tu correo y te enviaremos un enlace para crear una nueva contraseña.
          </p>

          {sent ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              Si existe una cuenta con ese correo, recibirás un enlace en unos minutos.
              Revisa también la carpeta de spam.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-stone-700">Correo electrónico</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-stone-200 bg-[#fbfdfc] px-4 py-2.5 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
                />
              </div>

              {error && <p className="text-sm text-rose-600">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857] disabled:opacity-50"
              >
                {loading ? 'Enviando…' : 'Enviar enlace'}
              </button>
            </form>
          )}

          <p className="mt-6 text-sm text-stone-500">
            <Link href="/login" className="font-semibold text-[#059669] hover:underline">
              ← Volver a iniciar sesión
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
