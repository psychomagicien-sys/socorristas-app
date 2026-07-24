'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

interface Slot {
  id: string
  day_of_week: number
  start_time: string
  end_time: string
}

interface Props {
  practitionerId: string
  initialSlots: Slot[]
}

export default function AgendaClient({ practitionerId, initialSlots }: Props) {
  const [slots, setSlots] = useState<Slot[]>(initialSlots)
  const [newDay, setNewDay] = useState(1)
  const [newStart, setNewStart] = useState('09:00')
  const [newEnd, setNewEnd] = useState('10:00')
  const [saving, setSaving] = useState(false)

  async function addSlot() {
    setSaving(true)
    const supabase = createClient()
    const { data, error } = await supabase
      .from('availability_slots')
      .insert({
        practitioner_id: practitionerId,
        day_of_week: newDay,
        start_time: newStart,
        end_time: newEnd,
      })
      .select()
      .single()

    if (!error && data) {
      setSlots([...slots, data])
    }
    setSaving(false)
  }

  async function deleteSlot(id: string) {
    const supabase = createClient()
    await supabase.from('availability_slots').delete().eq('id', id)
    setSlots(slots.filter((s) => s.id !== id))
  }

  return (
    <section className="mb-6 rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-sm">
      <h2 className="mb-4 font-semibold text-[#064e3b]">Agenda semanal</h2>

      {/* Lista de slots */}
      {slots.length === 0 && (
        <p className="mb-4 text-sm text-stone-400">No tienes horarios configurados.</p>
      )}
      <div className="mb-6 flex flex-col gap-2">
        {slots
          .sort((a, b) => a.day_of_week - b.day_of_week)
          .map((slot) => (
            <div key={slot.id} className="flex items-center justify-between rounded-xl bg-[#f1faf5] px-4 py-2 text-sm">
              <span className="font-medium text-[#064e3b]">{DAYS[slot.day_of_week]}</span>
              <span className="text-stone-500">{slot.start_time.slice(0,5)} – {slot.end_time.slice(0,5)}</span>
              <button
                onClick={() => deleteSlot(slot.id)}
                aria-label="Eliminar horario"
                className="text-lg text-stone-300 transition-colors hover:text-rose-500"
              >
                ×
              </button>
            </div>
          ))}
      </div>

      {/* Ajouter un slot */}
      <div className="border-t border-[#eef7f2] pt-4">
        <p className="mb-3 text-sm font-medium text-stone-600">Añadir horario</p>
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-xs text-stone-400">Día</label>
            <select
              value={newDay}
              onChange={(e) => setNewDay(Number(e.target.value))}
              className="rounded-lg border border-stone-200 bg-[#fbfdfc] px-3 py-2 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
            >
              {DAYS.map((day, i) => (
                <option key={i} value={i}>{day}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-400">Inicio</label>
            <input
              type="time"
              value={newStart}
              onChange={(e) => setNewStart(e.target.value)}
              className="rounded-lg border border-stone-200 bg-[#fbfdfc] px-3 py-2 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-400">Fin</label>
            <input
              type="time"
              value={newEnd}
              onChange={(e) => setNewEnd(e.target.value)}
              className="rounded-lg border border-stone-200 bg-[#fbfdfc] px-3 py-2 text-sm transition-colors focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#a7f3d0]"
            />
          </div>
          <button
            onClick={addSlot}
            disabled={saving}
            className="rounded-full bg-[#059669] px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857] disabled:opacity-50"
          >
            {saving ? '…' : '+ Añadir'}
          </button>
        </div>
      </div>
    </section>
  )
}
