'use client'

import { useState } from 'react'
import {
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import { SESSION_PRICE_CENTS, formatPriceEUR } from '@/types'

const PRICE = formatPriceEUR(SESSION_PRICE_CENTS)

interface Props {
  sessionId: string
  practitionerName: string
}

export default function CheckoutForm({ sessionId, practitionerName }: Props) {
  const stripe = useStripe()
  const elements = useElements()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)
    setError('')

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/session/${sessionId}/confirmation`,
      },
    })

    if (error) {
      setError(error.message ?? 'Error al procesar el pago.')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="rounded-2xl border border-[#dcf0e6] bg-[#f1faf5] p-5 text-sm text-stone-600">
        <p>Sesión con <strong className="text-[#064e3b]">{practitionerName}</strong></p>
        <p className="mt-1 text-2xl font-bold text-[#064e3b]">{PRICE}</p>
        <p className="mt-1 text-xs text-stone-500">Sesión única · ~20 minutos</p>
      </div>

      <PaymentElement />

      {error && <p className="text-sm text-rose-600">{error}</p>}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full rounded-full bg-[#059669] py-3.5 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857] disabled:opacity-50"
      >
        {loading ? 'Procesando…' : `Pagar ${PRICE}`}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-stone-400">
        <svg className="h-3.5 w-3.5 text-[#059669]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" rx="2.5" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
        Pago seguro con Stripe.
      </p>

      <p className="text-center text-xs leading-relaxed text-stone-400">
        Al pagar, aceptas nuestros{' '}
        <a href="/legal" target="_blank" className="underline hover:text-[#047857]">Términos de uso</a>
        {' '}y la{' '}
        <a href="/privacidad" target="_blank" className="underline hover:text-[#047857]">Política de privacidad</a>
        {' '}y las{' '}
        <a href="/menciones-legales" target="_blank" className="underline hover:text-[#047857]">Menciones legales</a>.
      </p>
    </form>
  )
}
