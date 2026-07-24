'use client'

import { useState } from 'react'

export default function EmergencyButton() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-2">
      {expanded && (
        <div className="max-w-xs rounded-2xl border border-red-200 bg-white p-4 text-sm shadow-lg">
          <p className="mb-2 font-semibold text-stone-800">¿Estás en peligro inmediato?</p>
          <a
            href="tel:112"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-center text-lg font-bold text-white transition-colors hover:bg-red-700"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2Z" />
            </svg>
            Llamar al 112
          </a>
          <p className="mt-2 text-center text-xs text-stone-400">
            Servicio de emergencias gratuito 24h
          </p>
        </div>
      )}
      <button
        onClick={() => setExpanded(!expanded)}
        aria-label="Emergencia: llamar al 112"
        className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-3 font-bold text-white shadow-lg transition-all hover:bg-red-700"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2Z" />
        </svg>
        {expanded ? 'Cerrar' : '112'}
      </button>
    </div>
  )
}
