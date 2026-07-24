import { NextRequest, NextResponse } from 'next/server'
import { requireUser } from '@/lib/auth'
import { stripe, SESSION_PRICE_CENTS, PLATFORM_FEE_CENTS } from '@/lib/stripe'

export async function POST(req: NextRequest) {
  const auth = await requireUser()
  if (auth instanceof NextResponse) return auth
  const { user, admin } = auth

  const { practitioner_id, mode, scheduled_at } = await req.json()

  if (!practitioner_id || !mode) {
    return NextResponse.json({ error: 'Faltan parámetros' }, { status: 400 })
  }

  if (mode === 'reservar' && !scheduled_at) {
    return NextResponse.json({ error: 'Falta la fecha de la reserva' }, { status: 400 })
  }

  // Vérifier que le praticien est actif et a un compte Stripe
  const { data: practitioner } = await admin
    .from('practitioners')
    .select('*, profiles(first_name)')
    .eq('id', practitioner_id)
    .eq('is_active', true)
    .single()

  if (!practitioner) {
    return NextResponse.json({ error: 'Socorrista no encontrado' }, { status: 404 })
  }

  if (!practitioner.stripe_account_id) {
    return NextResponse.json({ error: 'Este Socorrista aún no puede recibir pagos' }, { status: 400 })
  }

  // Créer le PaymentIntent Stripe
  // En prod : Destination Charge avec split 85/15
  // En test : paiement simple si le compte Connect n'est pas encore activé
  let paymentIntent
  try {
    const paymentIntentParams: Parameters<typeof stripe.paymentIntents.create>[0] = {
      amount: SESSION_PRICE_CENTS,
      currency: 'eur',
      metadata: {
        practitioner_id,
        person_id: user.id,
        mode,
      },
    }

    // Ajouter le split seulement en production (practitioner.stripe_account_id
    // est déjà garanti non-null à ce stade, cf. le early-return ci-dessus)
    if (process.env.NODE_ENV === 'production') {
      paymentIntentParams.application_fee_amount = PLATFORM_FEE_CENTS
      paymentIntentParams.transfer_data = {
        destination: practitioner.stripe_account_id,
      }
    }

    paymentIntent = await stripe.paymentIntents.create(paymentIntentParams)
  } catch (err: unknown) {
    // Le message brut de Stripe (anglais, technique) reste dans les logs ;
    // l'utilisateur reçoit un message générique en espagnol.
    const message = err instanceof Error ? err.message : 'Erreur Stripe inconnue'
    console.error('Stripe error:', message)
    return NextResponse.json(
      { error: 'No se pudo procesar el pago. Inténtalo de nuevo.' },
      { status: 500 }
    )
  }

  // Créer la session en base
  const { data: session, error: sessionError } = await admin
    .from('sessions')
    .insert({
      person_id: user.id,
      practitioner_id,
      mode,
      status: 'pending_payment',
      scheduled_at: mode === 'reservar' ? scheduled_at : null,
      amount_cents: SESSION_PRICE_CENTS,
      platform_fee_cents: PLATFORM_FEE_CENTS,
      stripe_payment_intent_id: paymentIntent.id,
    })
    .select()
    .single()

  if (sessionError) {
    return NextResponse.json({ error: sessionError.message }, { status: 500 })
  }

  return NextResponse.json({
    clientSecret: paymentIntent.client_secret,
    sessionId: session.id,
  })
}
