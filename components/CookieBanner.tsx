'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('cookies-accepted')
    if (!accepted) setVisible(true)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex flex-col items-center justify-between gap-3 bg-[#053d2f] px-4 py-3 text-white sm:flex-row">
      <p className="text-sm text-white/75">
        Usamos cookies técnicas necesarias para el funcionamiento de la plataforma.{' '}
        <Link href="/privacidad" className="text-[#6ee7b7] underline hover:text-white">
          Política de privacidad
        </Link>
      </p>
      <button
        onClick={() => {
          localStorage.setItem('cookies-accepted', 'true')
          setVisible(false)
        }}
        className="whitespace-nowrap rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#053d2f] transition-colors hover:bg-[#f0fdf9]"
      >
        Aceptar
      </button>
    </div>
  )
}
