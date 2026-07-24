import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import DashboardClient from './DashboardClient'
import AgendaClient from './AgendaClient'
import PersonDashboard from './PersonDashboard'
import SiteHeader from '@/components/SiteHeader'
import { Profile, Session } from '@/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) {
    redirect('/')
  }

  // Espace client : historique de ses sessions + déconnexion.
  // (Avant, un compte 'person' était renvoyé à l'accueil sans explication.)
  if (profile.role === 'person') {
    const admin = createAdminClient()
    // practitioner_id référence practitioners(id), qui référence profiles(id)
    // — d'où la jointure imbriquée pour récupérer le prénom.
    const { data: sessions } = await admin
      .from('sessions')
      .select('*, practitioners(profiles(first_name))')
      .eq('person_id', user.id)
      .order('created_at', { ascending: false })

    return (
      <>
        <SiteHeader showLogin={false} />
        <PersonDashboard
          profile={profile as Profile}
          sessions={(sessions ?? []) as unknown as (Session & {
            practitioners: { profiles: { first_name: string } | null } | null
          })[]}
        />
      </>
    )
  }

  const { data: practitioner } = await supabase
    .from('practitioners')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: slots } = await supabase
    .from('availability_slots')
    .select('*')
    .eq('practitioner_id', user.id)
    .order('day_of_week')

  return (
    <>
      <SiteHeader showLogin={false} />
      <DashboardClient profile={profile} practitioner={practitioner} />
      <div className="mx-auto max-w-2xl px-4 pb-12">
        <AgendaClient
          practitionerId={user.id}
          initialSlots={slots ?? []}
        />
      </div>
    </>
  )
}
