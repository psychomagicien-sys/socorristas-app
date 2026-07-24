import { NextRequest, NextResponse } from 'next/server'
import { requireUser } from '@/lib/auth'
import { stripe } from '@/lib/stripe'
import { notifyRefund } from '@/lib/notifications'

// Remplace l'ancien mécanisme où WaitingRoom.tsx appelait directement
// /api/cron/expire-sessions (la route globale du cron) avec un secret
// censé être serveur-only mais lu depuis NEXT_PUBLIC_CRON_SECRET — une
// variable qui n'existe nulle part, donc systématiquement remplacée par le
// literal hardcodé 'socorristas-cron-2026', visible par quiconque ouvre le
// bundle JS. N'importe qui pouvait ainsi déclencher le remboursement en
// masse de TOUTES les sessions en attente, pas seulement la sienne.
//
// Ici : pas de secret du tout. L'utilisateur authentifié ne peut agir que
// sur SA PROPRE session (filtre person_id = user.id), et seulement si elle
// est réellement éligible. Le cron quotidien reste un filet de secours pour
// les cas où le client ferme l'onglet avant ce délai.
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const auth = await requireUser()
  if (auth instanceof NextResponse) return auth
  const { user, admin } = auth

  const { data: session } = await admin
    .from('sessions')
    .select('*, profiles!sessions_person_id_fkey(first_name)')
    .eq('id', id)
    .eq('person_id', user.id)
    .single()

  if (!session) {
    return NextResponse.json({ error: 'Sesión no encontrada' }, { status: 404 })
  }

  // Le SLA "3 minutes ou remboursement" ne concerne que les sessions
  // immédiates ('ahora'). Une réservation planifiée ('reservar') attend une
  // confirmation du praticien sans urgence de paiement.
  if (session.mode !== 'ahora' || session.status !== 'pending_practitioner') {
    return NextResponse.json({ status: session.status })
  }

  const threeMinutesAgo = Date.now() - 3 * 60 * 1000
  if (new Date(session.created_at).getTime() > threeMinutesAgo) {
    return NextResponse.json({ status: session.status })
  }

  await stripe.refunds.create({ payment_intent: session.stripe_payment_intent_id })

  await admin
    .from('sessions')
    .update({ status: 'refunded' })
    .eq('id', session.id)

  const { data: authUser } = await admin.auth.admin.getUserById(user.id)
  const personProfile = session.profiles as { first_name: string } | null

  if (authUser?.user?.email) {
    await notifyRefund({
      personEmail: authUser.user.email,
      personName: personProfile?.first_name ?? 'cliente',
    }).catch(console.error)
  }

  return NextResponse.json({ status: 'refunded' })
}
