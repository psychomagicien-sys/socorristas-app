import { NextRequest, NextResponse } from 'next/server'
import { requireUser } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const auth = await requireUser()
  if (auth instanceof NextResponse) return auth
  const { user, admin } = auth

  const { session_id } = await req.json()

  // Vérifier que la session appartient à cet utilisateur, et verrouiller la
  // création de room : si daily_room_url est déjà posé, on le renvoie tel
  // quel au lieu d'en créer un second (cf. constat A4 — sans ce garde-fou,
  // client et praticien pouvaient atterrir dans deux rooms différentes si
  // les deux déclenchaient cet appel avant que le premier ait fini).
  const { data: session } = await admin
    .from('sessions')
    .select('*')
    .eq('id', session_id)
    .or(`person_id.eq.${user.id},practitioner_id.eq.${user.id}`)
    .single()

  if (!session) {
    return NextResponse.json({ error: 'Sesión no encontrada' }, { status: 404 })
  }

  if (session.daily_room_url) {
    return NextResponse.json({ url: session.daily_room_url })
  }

  if (!process.env.DAILY_API_KEY) {
    // Mode développement sans Daily.co : retourner un lien fictif
    const mockUrl = `https://socorristas.daily.co/session-${session_id}`
    await admin
      .from('sessions')
      .update({ daily_room_url: mockUrl, status: 'in_progress' })
      .eq('id', session_id)
    return NextResponse.json({ url: mockUrl })
  }

  // Créer une room Daily.co (durée max 35 min = 20 min session + marge)
  const expiresAt = Math.floor(Date.now() / 1000) + 35 * 60

  const response = await fetch('https://api.daily.co/v1/rooms', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DAILY_API_KEY}`,
    },
    body: JSON.stringify({
      name: `session-${session_id}`,
      privacy: 'private',
      properties: {
        exp: expiresAt,
        enable_recording: 'off', // RGPD : pas d'enregistrement
        start_video_off: false,
        start_audio_off: false,
        geo: 'eu', // Serveurs EU
      },
    }),
  })

  const room = await response.json()

  if (!response.ok) {
    return NextResponse.json({ error: room.error ?? 'Error al crear la sala de vídeo' }, { status: 500 })
  }

  await admin
    .from('sessions')
    .update({ daily_room_url: room.url, status: 'in_progress' })
    .eq('id', session_id)

  return NextResponse.json({ url: room.url })
}
