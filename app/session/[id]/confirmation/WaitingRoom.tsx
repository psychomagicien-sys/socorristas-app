'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { SESSION_PRICE_CENTS, formatPriceEUR } from '@/types'

interface Props {
  sessionId: string
  initialStatus: string
  practitionerName: string
}

export default function WaitingRoom({ sessionId, initialStatus, practitionerName }: Props) {
  const router = useRouter()
  const [status, setStatus] = useState(initialStatus)
  const [timeLeft, setTimeLeft] = useState(180) // 3 minutes

  // Écoute Supabase Realtime pour les changements de statut
  useEffect(() => {
    const supabase = createClient()
    const channel = supabase
      .channel(`session-${sessionId}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'sessions', filter: `id=eq.${sessionId}` },
        (payload) => {
          const newStatus = payload.new.status
          setStatus(newStatus)
          if (newStatus === 'confirmed') {
            setTimeout(() => router.push(`/session/${sessionId}`), 1500)
          }
        }
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [sessionId, router])

  // Compte à rebours + déclenchement expiration après 3 minutes.
  // Appelle une route scoped à CETTE session (authentifiée par cookie, pas
  // de secret partagé) plutôt que la route cron globale — voir le
  // commentaire dans app/api/sessions/[id]/expire/route.ts.
  useEffect(() => {
    if (status !== 'pending_practitioner') return
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval)
          fetch(`/api/sessions/${sessionId}/expire`, { method: 'POST' })
            .then((r) => r.json())
            .then((d) => { if (d.status) setStatus(d.status) })
            .catch(() => {})
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [status, sessionId])

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0')
  const seconds = (timeLeft % 60).toString().padStart(2, '0')
  const progress = (timeLeft / 180) * 100

  // Session confirmée
  if (status === 'confirmed') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4 text-center">
        <div className="max-w-sm">
          <div className="mx-auto mb-6 flex h-20 w-20 animate-bounce items-center justify-center rounded-full bg-[#d1fae5] text-[#059669]">
            <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 13 4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display mb-3 text-2xl font-bold text-[#064e3b]">¡{practitionerName} ha aceptado!</h1>
          <p className="text-stone-500">Entrando a la sesión…</p>
        </div>
      </main>
    )
  }

  // Session remboursée
  if (status === 'refunded') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4 text-center">
        <div className="max-w-sm">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-stone-100 text-stone-400">
            <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M8 15c1-1.2 2.4-2 4-2s3 .8 4 2" />
              <path d="M9 9h.01M15 9h.01" />
            </svg>
          </div>
          <h1 className="font-display mb-3 text-2xl font-bold text-[#064e3b]">Ningún Socorrista disponible</h1>
          <p className="mb-2 text-stone-500">Lo sentimos. Tu pago de <strong className="text-[#064e3b]">{formatPriceEUR(SESSION_PRICE_CENTS)}</strong> ha sido reembolsado automáticamente.</p>
          <p className="mb-8 text-sm text-stone-400">Aparecerá en tu cuenta en 3-5 días hábiles.</p>
          <Link href="/" className="inline-block rounded-full bg-[#059669] px-6 py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]">
            Intentarlo de nuevo
          </Link>
        </div>
      </main>
    )
  }

  // En attente
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4 text-center">
      <div className="w-full max-w-sm">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#d1fae5] text-[#059669]">
          <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </div>
        <h1 className="font-display mb-2 text-2xl font-bold text-[#064e3b]">¡Pago confirmado!</h1>
        <p className="mb-6 text-stone-500">
          Hemos notificado a <strong className="text-[#064e3b]">{practitionerName}</strong>. Está respondiendo…
        </p>

        {/* Compte à rebours */}
        <div className="mb-6 rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-sm">
          <p className="mb-2 text-sm text-stone-400">Tiempo restante para confirmar</p>
          <div className={`mb-4 font-mono text-5xl font-bold ${timeLeft < 60 ? 'text-rose-600' : 'text-[#064e3b]'}`}>
            {minutes}:{seconds}
          </div>
          {/* Barre de progression */}
          <div className="h-2 w-full rounded-full bg-[#eef7f2]">
            <div
              className={`h-2 rounded-full transition-all duration-1000 ${timeLeft < 60 ? 'bg-rose-500' : 'bg-[#059669]'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="text-xs text-stone-400">
          Si no responde en el tiempo indicado, tu pago será reembolsado automáticamente.
        </p>
      </div>
    </main>
  )
}
