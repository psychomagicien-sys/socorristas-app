'use client'

import { Suspense, useEffect, useState } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Elements } from '@stripe/react-stripe-js'
import { getStripe } from '@/lib/stripe-client'
import { createClient } from '@/lib/supabase/client'
import CheckoutForm from '@/components/CheckoutForm'

function PagoForm() {
  const { practitionerId } = useParams<{ practitionerId: string }>()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [clientSecret, setClientSecret] = useState('')
  const [sessionId, setSessionId] = useState('')
  const [practitionerName, setPractitionerName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function init() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push(`/login?redirect=/pago/${practitionerId}`)
        return
      }

      // Récupérer le nom du praticien
      const { data: pract } = await supabase
        .from('practitioners')
        .select('profiles(first_name)')
        .eq('id', practitionerId)
        .single()

      if (pract?.profiles) {
        const profiles = pract.profiles as unknown as { first_name: string } | { first_name: string }[]
        const profile = Array.isArray(profiles) ? profiles[0] : profiles
        setPractitionerName(profile?.first_name ?? '')
      }

      // Créer la session + PaymentIntent
      const mode = searchParams.get('mode') === 'reservar' ? 'reservar' : 'ahora'
      const scheduledAt = searchParams.get('scheduled_at')

      const res = await fetch('/api/sessions/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          practitioner_id: practitionerId,
          mode,
          scheduled_at: mode === 'reservar' ? scheduledAt : undefined,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Error al iniciar el pago.')
        setLoading(false)
        return
      }

      setClientSecret(data.clientSecret)
      setSessionId(data.sessionId)
      setLoading(false)
    }

    init()
  }, [practitionerId, router, searchParams])

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef]">
        <p className="flex items-center gap-2 text-[#047857]">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#a7f3d0] border-t-[#059669]" />
          Preparando el pago…
        </p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4">
        <div className="max-w-sm rounded-2xl border border-[#f5d9d9] bg-white p-8 text-center shadow-sm">
          <p className="mb-4 text-rose-600">{error}</p>
          <button onClick={() => router.back()} className="text-sm font-semibold text-[#059669] underline">
            Volver
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(5,150,105,0.10) 0%, transparent 55%)',
        }}
      />
      <div className="relative w-full max-w-md">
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
          <h1 className="font-display mb-2 text-2xl font-bold text-[#064e3b]">Reservar sesión</h1>
          <p className="mb-8 text-sm text-stone-500">
            Introduce tus datos de pago para confirmar la sesión.
          </p>

          {clientSecret && (
            <Elements stripe={getStripe()} options={{ clientSecret, locale: 'es' }}>
              <CheckoutForm sessionId={sessionId} practitionerName={practitionerName} />
            </Elements>
          )}
        </div>
      </div>
    </main>
  )
}

export default function PagoPage() {
  return (
    <Suspense>
      <PagoForm />
    </Suspense>
  )
}
