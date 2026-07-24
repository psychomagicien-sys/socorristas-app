'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import SiteHeader from '@/components/SiteHeader'
import { SESSION_PRICE_CENTS, formatPriceEUR } from '@/types'

const PRICE = formatPriceEUR(SESSION_PRICE_CENTS)

const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

interface Slot {
  id: string
  day_of_week: number
  start_time: string
  end_time: string
}

export default function ReservarPage() {
  const { practitionerId } = useParams<{ practitionerId: string }>()
  const router = useRouter()
  const [slots, setSlots] = useState<Slot[]>([])
  const [practitionerName, setPractitionerName] = useState('')
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()

      const { data: pract } = await supabase
        .from('practitioners')
        .select('profiles(first_name), availability_slots(*)')
        .eq('id', practitionerId)
        .single()

      if (pract) {
        const profiles = pract.profiles as unknown as { first_name: string }
        setPractitionerName(profiles?.first_name ?? '')
        setSlots((pract.availability_slots as Slot[]) ?? [])
      }
      setLoading(false)
    }
    load()
  }, [practitionerId])

  // Générer les prochaines dates pour chaque slot (7 prochains jours)
  function getNextDates(dayOfWeek: number): string[] {
    const dates: string[] = []
    const today = new Date()
    for (let i = 1; i <= 14; i++) {
      const d = new Date(today)
      d.setDate(today.getDate() + i)
      if (d.getDay() === dayOfWeek) {
        dates.push(d.toISOString().split('T')[0])
        if (dates.length >= 3) break
      }
    }
    return dates
  }

  function handleSelectSlotAndDate(slot: Slot, date: string) {
    setSelectedSlot(slot)
    setSelectedDate(date)
  }

  async function handleConfirm() {
    if (!selectedSlot || !selectedDate) return
    const scheduledAt = `${selectedDate}T${selectedSlot.start_time}`
    router.push(`/pago/${practitionerId}?mode=reservar&scheduled_at=${encodeURIComponent(scheduledAt)}`)
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef]">
        <p className="flex items-center gap-2 text-[#047857]">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#a7f3d0] border-t-[#059669]" />
          Cargando agenda…
        </p>
      </main>
    )
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-12">
        <h1 className="font-display mb-1 text-2xl font-bold text-[#064e3b]">Reservar sesión</h1>
        <p className="mb-8 text-sm text-stone-500">con {practitionerName} · {PRICE} · ~20 minutos</p>

        {slots.length === 0 && (
          <div className="rounded-2xl border border-[#dcf0e6] bg-white p-8 text-center text-stone-500 shadow-sm">
            Este Socorrista no tiene horarios disponibles por ahora.
          </div>
        )}

        <div className="flex flex-col gap-6">
          {slots
            .sort((a, b) => a.day_of_week - b.day_of_week)
            .map((slot) => {
              const dates = getNextDates(slot.day_of_week)
              return (
                <div key={slot.id} className="rounded-2xl border border-[#dcf0e6] bg-white p-5 shadow-sm">
                  <p className="mb-1 font-semibold text-[#064e3b]">
                    {DAYS[slot.day_of_week]}
                  </p>
                  <p className="mb-4 text-sm text-stone-400">
                    {slot.start_time.slice(0, 5)} – {slot.end_time.slice(0, 5)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {dates.map((date) => (
                      <button
                        key={date}
                        onClick={() => handleSelectSlotAndDate(slot, date)}
                        className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                          selectedSlot?.id === slot.id && selectedDate === date
                            ? 'bg-[#059669] text-white shadow-sm shadow-emerald-600/20'
                            : 'bg-[#ecfdf5] text-[#047857] hover:bg-[#d1fae5]'
                        }`}
                      >
                        {new Date(date + 'T12:00:00').toLocaleDateString('es-ES', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
        </div>

        {selectedSlot && selectedDate && (
          <div className="mt-8 rounded-2xl border border-[#a7f3d0] bg-[#f1faf5] p-5">
            <p className="mb-1 text-sm text-stone-600">Sesión seleccionada:</p>
            <p className="font-semibold text-[#064e3b]">
              {DAYS[selectedSlot.day_of_week]},{' '}
              {new Date(selectedDate + 'T12:00:00').toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
              })}{' '}
              a las {selectedSlot.start_time.slice(0, 5)}
            </p>
            <button
              onClick={handleConfirm}
              className="mt-4 w-full rounded-full bg-[#059669] py-3 font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
            >
              Continuar al pago → {PRICE}
            </button>
          </div>
        )}
      </main>
    </>
  )
}
