import { NextRequest, NextResponse } from 'next/server'
import { requireUser } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const auth = await requireUser()
  if (auth instanceof NextResponse) return auth
  const { user, admin } = auth

  const { session_id, rating } = await req.json()

  if (!session_id) {
    return NextResponse.json({ error: 'session_id manquant' }, { status: 400 })
  }

  // IMPORTANT : on récupère la session UNE SEULE FOIS, avec le filtre de
  // propriété, et on réutilise ce même résultat pour le update ET la review.
  // L'ancienne version refaisait un second select sans filtre de propriété,
  // ce qui permettait à n'importe quel utilisateur connecté de poster une
  // note sur une session qui n'était pas la sienne.
  const { data: session } = await admin
    .from('sessions')
    .select('id, person_id, practitioner_id, status')
    .eq('id', session_id)
    .or(`person_id.eq.${user.id},practitioner_id.eq.${user.id}`)
    .single()

  if (!session) {
    return NextResponse.json({ error: 'Session introuvable' }, { status: 404 })
  }

  await admin
    .from('sessions')
    .update({ status: 'completed' })
    .eq('id', session.id)

  // Seule la personne accompagnée (jamais le praticien) peut noter la session.
  const isPerson = user.id === session.person_id

  if (isPerson && rating && rating >= 1 && rating <= 5) {
    // Une seule review par session : on évite les doublons en cas de double-clic.
    const { error: reviewError } = await admin
      .from('reviews')
      .upsert({ session_id: session.id, rating }, { onConflict: 'session_id' })

    if (!reviewError) {
      const { data: allReviews } = await admin
        .from('reviews')
        .select('rating, sessions!inner(practitioner_id)')
        .eq('sessions.practitioner_id', session.practitioner_id)

      if (allReviews && allReviews.length > 0) {
        const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        await admin
          .from('practitioners')
          .update({ avg_rating: Math.round(avg * 10) / 10 })
          .eq('id', session.practitioner_id)
      }
    }
  }

  return NextResponse.json({ success: true })
}
