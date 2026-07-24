import { createAdminClient } from '@/lib/supabase/admin'
import RealtimePractitioners from '@/components/RealtimePractitioners'
import SiteHeader from '@/components/SiteHeader'
import { Practitioner, SESSION_PRICE_CENTS, formatPriceEUR } from '@/types'

export const revalidate = 0

export default async function SocorristasPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>
}) {
  const { mode } = await searchParams
  // Client admin (serveur uniquement) : la RLS sur `profiles` empêche un
  // visiteur de lire les prénoms des praticiens via le client cookie —
  // c'est un annuaire public, la lecture se fait donc côté serveur.
  const supabase = createAdminClient()

  // Mode démo : tous les praticiens actifs sont montrés, même sans Stripe
  // configuré (choix produit assumé — la vitrine doit être fournie). Le
  // paiement reste bloqué côté API pour ceux sans stripe_account_id
  // ("Este Socorrista aún no puede recibir pagos").
  const { data: practitioners } = await supabase
    .from('practitioners')
    .select('*, profiles(first_name)')
    .eq('is_active', true)
    .order('avg_rating', { ascending: false })

  const price = formatPriceEUR(SESSION_PRICE_CENTS)
  const title = mode === 'reservar' ? 'Reservar una sesión' : 'Nuestros Socorristas'
  const subtitle = mode === 'reservar'
    ? 'Elige un Socorrista y selecciona un horario que te venga bien.'
    : 'Practicantes certificados O.R.A. por la EIPV, listos para acompañarte.'

  return (
    <>
      <SiteHeader />

      {/* Cabecera de sección */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f0fdf9] to-[#e7f7ef] px-4 pt-12 pb-10 sm:px-6">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% -20%, rgba(5,150,105,0.12) 0%, transparent 60%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#a7f3d0] bg-[#d1fae5] px-4 py-1 text-xs font-semibold uppercase tracking-[2px] text-[#047857]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
            Certificados EIPV
          </div>
          <h1 className="font-display text-3xl font-bold text-[#064e3b] sm:text-4xl">
            {title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-stone-600">{subtitle}</p>
          <p className="mt-4 inline-block rounded-full bg-white/70 px-4 py-1.5 text-sm font-semibold text-[#047857] ring-1 ring-[#c9ecda]">
            Sesión única de 20 min · {price}
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="-mt-4">
          <RealtimePractitioners
            initialPractitioners={(practitioners ?? []) as unknown as (Practitioner & { profiles: { first_name: string } })[]}
            mode={mode}
          />
        </div>
      </main>
    </>
  )
}
