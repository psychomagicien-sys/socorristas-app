'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  // La page de paiement envoie ?redirect=, le middleware ?redirectTo= :
  // on accepte les deux pour ne jamais perdre la page de destination.
  const redirectTo = searchParams.get('redirectTo') ?? searchParams.get('redirect')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notConfirmed, setNotConfirmed] = useState(false)
  const [resent, setResent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setNotConfirmed(false)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      if (error.message.toLowerCase().includes('not confirmed')) {
        setNotConfirmed(true)
      } else {
        setError('Correo o contraseña incorrectos.')
      }
      setLoading(false)
      return
    }

    router.push(redirectTo ?? '/dashboard')
    router.refresh()
  }

  async function handleResend() {
    const supabase = createClient()
    await supabase.auth.resend({ type: 'signup', email })
    setResent(true)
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
          <h1 className="font-display mb-1 text-2xl font-bold text-[#064e3b]">Iniciar sesión</h1>
          <p className="mb-8 text-sm text-stone-500">
            ¿Nuevo aquí?{' '}
            <Link href="/signup" className="font-semibold text-[#059669] hover:underline">
              Crear cuenta
            </Link>
          </p>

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
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="block text-sm font-medium text-stone-700">Contraseña</label>
                <Link href="/recuperar" className="text-xs text-[#059669] hover:underline">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-stone-200 bg-[#fbfdfc] px-4 py-2.5 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
              />
            </div>

            {error && <p className="text-sm text-rose-600">{error}</p>}

            {notConfirmed && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                <p className="mb-2">
                  Tu cuenta aún no está confirmada. Busca el correo de confirmación
                  (revisa también spam) y haz clic en el enlace.
                </p>
                {resent ? (
                  <p className="font-medium">Correo reenviado ✓</p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    className="font-semibold underline"
                  >
                    Reenviar correo de confirmación
                  </button>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857] disabled:opacity-50"
            >
              {loading ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
