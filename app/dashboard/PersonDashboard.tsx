'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Profile, Session, SessionStatus } from '@/types'

type SessionWithPractitioner = Session & {
  practitioners?: { profiles?: { first_name: string } | null } | null
}

interface Props {
  profile: Profile
  sessions: SessionWithPractitioner[]
}

const STATUS_LABELS: Record<SessionStatus, { label: string; classes: string }> = {
  pending_payment: { label: 'Pago pendiente', classes: 'bg-stone-100 text-stone-600' },
  pending_practitioner: { label: 'Esperando confirmación', classes: 'bg-amber-100 text-amber-700' },
  confirmed: { label: 'Confirmada', classes: 'bg-emerald-100 text-emerald-700' },
  in_progress: { label: 'En curso', classes: 'bg-emerald-100 text-emerald-700' },
  completed: { label: 'Completada', classes: 'bg-stone-100 text-stone-600' },
  cancelled: { label: 'Cancelada', classes: 'bg-rose-100 text-rose-700' },
  refunded: { label: 'Reembolsada', classes: 'bg-rose-100 text-rose-700' },
}

export default function PersonDashboard({ profile, sessions }: Props) {
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-10 flex items-start justify-between">
        <div>
          <h1 className="font-display mb-1 text-2xl font-bold text-[#064e3b]">
            Hola, {profile.first_name}
          </h1>
          <p className="text-sm text-stone-500">Tu cuenta</p>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-full border border-[#dcf0e6] px-4 py-2 text-sm text-stone-500 transition-colors hover:border-[#a7f3d0] hover:text-[#047857]"
        >
          Cerrar sesión
        </button>
      </div>

      <section className="mb-6 rounded-2xl border border-[#dcf0e6] bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-semibold text-[#064e3b]">Tus sesiones</h2>

        {sessions.length === 0 ? (
          <div className="py-8 text-center">
            <p className="mb-6 text-sm text-stone-400">
              Todavía no tienes ninguna sesión.
            </p>
            <Link
              href="/socorristas"
              className="inline-block rounded-full bg-[#059669] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
            >
              Buscar un Socorrista →
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-[#eef7f2]">
            {sessions.map((s) => {
              const status = STATUS_LABELS[s.status] ?? {
                label: s.status,
                classes: 'bg-stone-100 text-stone-600',
              }
              const date = new Date(s.scheduled_at ?? s.created_at)
              const joinable = s.status === 'confirmed' || s.status === 'in_progress'

              return (
                <li key={s.id} className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#064e3b]">
                      {s.practitioners?.profiles?.first_name ?? 'Socorrista'}
                    </p>
                    <p className="text-xs text-stone-400">
                      {date.toLocaleString('es-ES', {
                        day: 'numeric',
                        month: 'long',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${status.classes}`}>
                      {status.label}
                    </span>
                    {joinable && (
                      <Link
                        href={`/session/${s.id}`}
                        className="text-sm font-semibold text-[#059669] hover:underline"
                      >
                        Entrar →
                      </Link>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {sessions.length > 0 && (
        <Link
          href="/socorristas"
          className="block rounded-full bg-[#059669] py-3 text-center font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
        >
          Reservar una nueva sesión →
        </Link>
      )}
    </main>
  )
}
