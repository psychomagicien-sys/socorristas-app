'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import PractitionerCard from './PractitionerCard'
import { Practitioner } from '@/types'

type PractitionerWithProfile = Practitioner & { profiles: { first_name: string } }

interface Props {
  initialPractitioners: PractitionerWithProfile[]
  mode?: string
}

export default function RealtimePractitioners({ initialPractitioners, mode }: Props) {
  const [practitioners, setPractitioners] = useState(initialPractitioners)

  useEffect(() => {
    const supabase = createClient()

    const channel = supabase
      .channel('practitioners-availability')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'practitioners',
        },
        (payload) => {
          setPractitioners((prev) =>
            prev.map((p) =>
              p.id === payload.new.id
                ? { ...p, is_available_now: payload.new.is_available_now }
                : p
            )
          )
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  if (!practitioners.length) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-[#dcf0e6] bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669]">
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4l2.5 2.5" />
          </svg>
        </div>
        <p className="font-semibold text-[#064e3b]">
          No hay Socorristas disponibles en este momento.
        </p>
        <p className="mt-1 text-sm text-stone-500">
          Vuelve a intentarlo en unos minutos — actualizamos la disponibilidad en tiempo real.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {practitioners.map((p) => (
        <PractitionerCard key={p.id} practitioner={p} mode={mode} />
      ))}
    </div>
  )
}
