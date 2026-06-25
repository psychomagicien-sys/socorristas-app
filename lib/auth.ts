import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

// Auth boilerplate répété dans toutes les routes API : on factorise.
// Usage :
//   const auth = await requireUser()
//   if (auth instanceof NextResponse) return auth
//   const { user, admin } = auth
export async function requireUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
  }

  return { user, admin: createAdminClient() }
}
