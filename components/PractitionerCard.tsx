'use client'

import { useRouter } from 'next/navigation'
import { Practitioner, SESSION_PRICE_CENTS, formatPriceEUR } from '@/types'

const PRICE = formatPriceEUR(SESSION_PRICE_CENTS)

const LANGUAGE_LABELS: Record<string, string> = {
  es: 'Español',
  'es-MX': 'Español (México)',
  'es-AR': 'Español (Argentina)',
  ca: 'Catalán',
  en: 'English',
}

const COUNTRY_FLAGS: Record<string, string> = {
  ES: '🇪🇸',
  MX: '🇲🇽',
  AR: '🇦🇷',
  CO: '🇨🇴',
  CL: '🇨🇱',
  PE: '🇵🇪',
}

const COUNTRY_LABELS: Record<string, string> = {
  ES: 'España',
  MX: 'México',
  AR: 'Argentina',
  CO: 'Colombia',
  CL: 'Chile',
  PE: 'Perú',
}

interface Props {
  practitioner: Practitioner & { profiles: { first_name: string } }
  mode?: string
}

export default function PractitionerCard({ practitioner: p, mode }: Props) {
  const router = useRouter()
  const isReservar = mode === 'reservar'

  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-[0_2px_16px_rgba(5,150,105,0.05)] transition-all hover:-translate-y-1 hover:border-[#a7f3d0] hover:shadow-[0_12px_32px_rgba(5,150,105,0.13)]">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#34d399] to-[#059669] text-xl font-bold text-white shadow-sm">
          {p.profiles?.first_name?.[0]?.toUpperCase() ?? '?'}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-[#064e3b]">
              {p.profiles?.first_name}
            </h2>
            {p.is_available_now && !isReservar && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Disponible ahora
              </span>
            )}
          </div>
          <p className="text-sm text-stone-500">
            {COUNTRY_FLAGS[p.country] ?? ''} {COUNTRY_LABELS[p.country] ?? p.country}
          </p>
        </div>
      </div>

      <p className="line-clamp-3 text-sm leading-relaxed text-stone-600">{p.bio}</p>

      <div className="flex flex-wrap gap-1.5">
        {p.languages.map((lang) => (
          <span
            key={lang}
            className="rounded-full bg-[#ecfdf5] px-2.5 py-0.5 text-xs font-medium text-[#047857]"
          >
            {LANGUAGE_LABELS[lang] ?? lang}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-[#eef7f2] pt-3 text-sm text-stone-400">
        <span className="font-mono text-xs">EIPV #{p.eipv_certification_number}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-stone-600">
          <svg className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.77l-5.2 2.74.99-5.79L1.58 7.62l5.82-.85L10 1.5z" />
          </svg>
          {p.avg_rating > 0 ? p.avg_rating.toFixed(1) : '—'}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-[#064e3b]">{PRICE}</span>
        <button
          onClick={() =>
            isReservar
              ? router.push(`/reservar/${p.id}`)
              : router.push(`/pago/${p.id}`)
          }
          className="rounded-full bg-[#059669] px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
        >
          {isReservar ? 'Ver agenda' : 'Seleccionar'}
        </button>
      </div>
    </div>
  )
}
