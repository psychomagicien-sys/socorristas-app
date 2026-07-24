'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  session: {
    id: string
    status: string
    daily_room_url: string | null
    person_id: string
    practitioner_id: string
    duration_minutes: number
    practitioners: { id: string; profiles: { first_name: string } | null } | null
  }
  userId: string
}

export default function SessionClient({ session, userId }: Props) {
  const router = useRouter()
  const isPractitioner = userId === session.practitioner_id
  const [timeLeft, setTimeLeft] = useState(session.duration_minutes * 60)
  const [rating, setRating] = useState(0)
  const [finished, setFinished] = useState(false)
  const [roomUrl, setRoomUrl] = useState(session.daily_room_url)
  const [loading, setLoading] = useState(!session.daily_room_url)

  const practitionerName = session.practitioners?.profiles?.first_name ?? 'Socorrista'

  // Créer la room si elle n'existe pas encore
  useEffect(() => {
    if (!roomUrl && session.status === 'confirmed') {
      fetch('/api/daily/create-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: session.id }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (d.url) setRoomUrl(d.url)
          setLoading(false)
        })
    }
  }, [roomUrl, session.id, session.status])

  // Timer
  useEffect(() => {
    if (finished || !roomUrl) return
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval)
          setFinished(true)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [finished, roomUrl])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0')
    const s = (seconds % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const handleComplete = useCallback(async (selectedRating?: number) => {
    await fetch('/api/sessions/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: session.id, rating: selectedRating }),
    })
    router.push('/')
  }, [session.id, router])

  // Page de confirmation praticien
  if (session.status === 'pending_practitioner' && isPractitioner) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4">
        <div className="w-full max-w-sm rounded-3xl border border-[#dcf0e6] bg-white p-8 text-center shadow-[0_8px_40px_rgba(5,150,105,0.10)]">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#d1fae5] text-[#059669]">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="6" width="14" height="12" rx="2.5" />
              <path d="m16 10 6-3v10l-6-3" />
            </svg>
          </div>
          <h1 className="font-display mb-3 text-xl font-bold text-[#064e3b]">Nueva solicitud de sesión</h1>
          <p className="mb-8 text-sm text-stone-500">
            Una persona necesita acompañamiento ahora. Tienes <strong className="text-[#064e3b]">3 minutos</strong> para responder.
          </p>
          <div className="flex gap-3">
            <button
              onClick={async () => {
                await fetch('/api/sessions/confirm', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ session_id: session.id, action: 'confirm' }),
                })
                router.refresh()
              }}
              className="flex-1 rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
            >
              Aceptar
            </button>
            <button
              onClick={async () => {
                await fetch('/api/sessions/confirm', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ session_id: session.id, action: 'decline' }),
                })
                router.push('/dashboard')
              }}
              className="flex-1 rounded-full bg-stone-100 py-3 font-semibold text-stone-600 transition-colors hover:bg-stone-200"
            >
              Declinar
            </button>
          </div>
        </div>
      </main>
    )
  }

  // Page de fin avec notation
  if (finished) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4 text-center">
        <div className="w-full max-w-sm rounded-3xl border border-[#dcf0e6] bg-white p-8 shadow-[0_8px_40px_rgba(5,150,105,0.10)]">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#d1fae5] text-[#059669]">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 13 4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display mb-3 text-2xl font-bold text-[#064e3b]">Sesión finalizada</h1>
          {!isPractitioner && (
            <>
              <p className="mb-6 text-stone-500">¿Cómo valorarías tu sesión con {practitionerName}?</p>
              <div className="mb-8 flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    aria-label={`${star} estrella${star > 1 ? 's' : ''}`}
                    className="transition-transform hover:scale-110"
                  >
                    <svg className={`h-9 w-9 ${star <= rating ? 'text-amber-400' : 'text-stone-200'}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.77l-5.2 2.74.99-5.79L1.58 7.62l5.82-.85L10 1.5z" />
                    </svg>
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleComplete(rating)}
                className="w-full rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
              >
                {rating > 0 ? 'Enviar valoración' : 'Saltar y terminar'}
              </button>
            </>
          )}
          {isPractitioner && (
            <button
              onClick={() => handleComplete()}
              className="w-full rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
            >
              Volver al panel
            </button>
          )}
        </div>
      </main>
    )
  }

  // Page de session en cours
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4">
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="font-display text-xl font-bold text-[#064e3b]">
            Sesión con {practitionerName}
          </h1>
          <div className={`flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-mono text-2xl font-bold shadow-sm ${timeLeft < 120 ? 'text-rose-600' : 'text-[#064e3b]'}`}>
            <span className={`h-2 w-2 rounded-full ${timeLeft < 120 ? 'bg-rose-500' : 'bg-[#059669]'} animate-pulse`} />
            {formatTime(timeLeft)}
          </div>
        </div>

        {loading ? (
          <div className="flex h-96 items-center justify-center rounded-2xl border border-[#dcf0e6] bg-white">
            <p className="flex items-center gap-2 text-[#047857]">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#a7f3d0] border-t-[#059669]" />
              Preparando la sala…
            </p>
          </div>
        ) : roomUrl ? (
          <iframe
            src={roomUrl}
            allow="camera; microphone; fullscreen; speaker; display-capture"
            className="h-96 w-full rounded-2xl border border-[#dcf0e6] shadow-sm"
          />
        ) : null}

        <div className="mt-4 flex justify-end">
          <button
            onClick={() => setFinished(true)}
            className="text-sm text-stone-400 underline transition-colors hover:text-rose-600"
          >
            Finalizar sesión
          </button>
        </div>
      </div>
    </main>
  )
}
