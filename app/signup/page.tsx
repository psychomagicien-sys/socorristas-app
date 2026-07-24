'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const router = useRouter()
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmEmail, setConfirmEmail] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { first_name: firstName, role: 'person' } },
    })

    if (error) {
      const msg = error.message.toLowerCase()
      if (msg.includes('invalid')) {
        setError('El correo electrónico no es válido.')
      } else if (msg.includes('already registered')) {
        setError('Ya existe una cuenta con este correo. Inicia sesión.')
      } else if (msg.includes('password')) {
        setError('La contraseña debe tener al menos 8 caracteres.')
      } else {
        setError('No se pudo crear la cuenta. Inténtalo de nuevo.')
      }
      setLoading(false)
      return
    }

    // Si Supabase exige la confirmation d'email, signUp réussit mais ne
    // crée PAS de session : rediriger comme si l'utilisateur était connecté
    // le laisserait croire que son compte ne marche pas.
    if (!data.session) {
      setConfirmEmail(true)
      setLoading(false)
      return
    }

    router.push('/socorristas')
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
          <h1 className="font-display mb-1 text-2xl font-bold text-[#064e3b]">Crear cuenta</h1>
          <p className="mb-8 text-sm text-stone-500">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-semibold text-[#059669] hover:underline">
              Iniciar sesión
            </Link>
          </p>

          {confirmEmail ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <p className="mb-1 font-semibold">¡Cuenta creada! 🎉</p>
              <p>
                Te hemos enviado un correo a <strong>{email}</strong>. Haz clic en el
                enlace del correo para confirmar tu cuenta y luego inicia sesión.
                Revisa también la carpeta de spam.
              </p>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700">Nombre</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="w-full rounded-xl border border-stone-200 bg-[#fbfdfc] px-4 py-2.5 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
              />
            </div>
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
              <label className="mb-1 block text-sm font-medium text-stone-700">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="w-full rounded-xl border border-stone-200 bg-[#fbfdfc] px-4 py-2.5 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
              />
            </div>

            {error && <p className="text-sm text-rose-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857] disabled:opacity-50"
            >
              {loading ? 'Creando cuenta…' : 'Crear cuenta'}
            </button>
          </form>
          )}

          <p className="mt-6 text-center text-xs leading-relaxed text-stone-400">
            Los Socorristas no son profesionales sanitarios. En caso de peligro inmediato, llama al <strong className="text-stone-600">112</strong>.
          </p>
        </div>
      </div>
    </main>
  )
}
