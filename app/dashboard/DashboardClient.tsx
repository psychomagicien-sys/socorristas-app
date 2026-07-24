'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Profile, Practitioner, PLATFORM_FEE_PERCENT, PRACTITIONER_PAYOUT_CENTS, formatPriceEUR } from '@/types'

interface Props {
  profile: Profile
  practitioner: Practitioner | null
}

export default function DashboardClient({ profile, practitioner }: Props) {
  const [isAvailable, setIsAvailable] = useState(practitioner?.is_available_now ?? false)
  const [bio, setBio] = useState(practitioner?.bio ?? '')
  const [phone, setPhone] = useState(practitioner?.phone_whatsapp ?? '')
  const [saving, setSaving] = useState(false)
  const [toggling, setToggling] = useState(false)
  const [saved, setSaved] = useState(false)
  const [connectLoading, setConnectLoading] = useState(false)

  async function handleStripeConnect() {
    setConnectLoading(true)
    const res = await fetch('/api/stripe/connect-onboarding', { method: 'POST' })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else setConnectLoading(false)
  }

  async function toggleAvailability() {
    setToggling(true)
    const supabase = createClient()
    const next = !isAvailable
    await supabase.from('practitioners').update({ is_available_now: next }).eq('id', profile.id)
    setIsAvailable(next)
    setToggling(false)
  }

  async function saveBio() {
    setSaving(true)
    const supabase = createClient()
    await supabase.from('practitioners').update({ bio, phone_whatsapp: phone || null }).eq('id', profile.id)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display mb-1 text-2xl font-bold text-[#064e3b]">
        Hola, {profile.first_name}
      </h1>
      <p className="mb-10 text-sm text-stone-500">Panel del Socorrista</p>

      {/* Disponibilidad */}
      <section className="mb-6 rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-semibold text-[#064e3b]">Estado de disponibilidad</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-[#064e3b]">
              {isAvailable ? 'Estás en guardia' : 'No estás disponible'}
            </p>
            <p className="mt-0.5 text-sm text-stone-400">
              {isAvailable
                ? 'Las personas pueden contactarte ahora'
                : 'Activa tu guardia para recibir sesiones'}
            </p>
          </div>
          <button
            onClick={toggleAvailability}
            disabled={toggling}
            aria-label={isAvailable ? 'Desactivar guardia' : 'Activar guardia'}
            className={`relative h-7 w-14 rounded-full transition-colors focus:outline-none ${
              isAvailable ? 'bg-[#059669]' : 'bg-stone-200'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                isAvailable ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Bio */}
      <section className="mb-6 rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-semibold text-[#064e3b]">Tu presentación</h2>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={4}
          placeholder="Cuéntales a las personas quién eres y cómo trabajas…"
          className="mb-3 w-full resize-none rounded-xl border border-stone-200 bg-[#fbfdfc] px-4 py-3 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
        />
        <label className="mb-1 block text-sm font-medium text-stone-700">
          Número WhatsApp <span className="font-normal text-stone-400">(para recibir alertas de nuevas sesiones)</span>
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+34 600 000 000"
          className="w-full rounded-xl border border-stone-200 bg-[#fbfdfc] px-4 py-2.5 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
        />
        <div className="mt-3 flex items-center justify-between">
          {saved && <p className="text-sm font-medium text-[#059669]">¡Guardado! ✓</p>}
          <button
            onClick={saveBio}
            disabled={saving}
            className="ml-auto rounded-full bg-[#059669] px-6 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857] disabled:opacity-50"
          >
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
        </div>
      </section>

      {/* Stripe Connect */}
      <section className="mb-6 rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-sm">
        <h2 className="mb-3 font-semibold text-[#064e3b]">Cuenta de pagos (Stripe)</h2>
        {practitioner?.stripe_account_id ? (
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#059669]" />
            <p className="text-sm text-stone-600">Cuenta Stripe conectada</p>
            <a
              href="https://dashboard.stripe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-xs font-semibold text-[#059669] hover:underline"
            >
              Ver dashboard →
            </a>
          </div>
        ) : (
          <div>
            <p className="mb-4 text-sm text-stone-500">
              Conecta tu cuenta Stripe para recibir el {Math.round((1 - PLATFORM_FEE_PERCENT) * 100)}% de cada sesión (≈{formatPriceEUR(PRACTITIONER_PAYOUT_CENTS)}).
            </p>
            <button
              onClick={handleStripeConnect}
              disabled={connectLoading}
              className="rounded-full bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5851db] disabled:opacity-50"
            >
              {connectLoading ? 'Redirigiendo…' : 'Conectar con Stripe'}
            </button>
          </div>
        )}
      </section>

      {/* Certificación */}
      <section className="rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-sm">
        <h2 className="mb-3 font-semibold text-[#064e3b]">Certificación EIPV</h2>
        <p className="text-sm text-stone-500">
          Número de certificación:{' '}
          <span className="font-mono font-medium text-[#047857]">
            {practitioner?.eipv_certification_number ?? '—'}
          </span>
        </p>
        <p className="mt-2 text-xs text-stone-400">
          Este número es visible públicamente en tu perfil.
        </p>
      </section>
    </main>
  )
}
