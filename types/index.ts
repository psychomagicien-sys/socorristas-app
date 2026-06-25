export type UserRole = 'person' | 'practitioner'

export interface Profile {
  id: string
  role: UserRole
  first_name: string
  created_at: string
}

export interface Practitioner {
  id: string
  bio: string
  languages: string[]
  country: string
  eipv_certification_number: string
  stripe_account_id: string | null
  phone_whatsapp: string | null
  is_available_now: boolean
  is_active: boolean
  avg_rating: number
  created_at: string
  profiles?: Profile
}

export interface AvailabilitySlot {
  id: string
  practitioner_id: string
  day_of_week: number
  start_time: string
  end_time: string
}

export type SessionMode = 'ahora' | 'reservar'
export type SessionStatus =
  | 'pending_payment'
  | 'pending_practitioner'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'refunded'

export interface Session {
  id: string
  person_id: string
  practitioner_id: string
  mode: SessionMode
  status: SessionStatus
  scheduled_at: string | null
  duration_minutes: number
  amount_cents: number
  platform_fee_cents: number
  stripe_payment_intent_id: string | null
  daily_room_url: string | null
  created_at: string
}

// Source unique de vérité pour le prix — ne jamais hardcoder "29€" ou "0.15"
// ailleurs. lib/stripe.ts importe ces mêmes constantes.
export const SESSION_PRICE_CENTS = 2900
export const PLATFORM_FEE_PERCENT = 0.15
export const PLATFORM_FEE_CENTS = Math.round(SESSION_PRICE_CENTS * PLATFORM_FEE_PERCENT)
export const PRACTITIONER_PAYOUT_CENTS = SESSION_PRICE_CENTS - PLATFORM_FEE_CENTS

export function formatPriceEUR(cents: number): string {
  return `${(cents / 100).toFixed(2).replace('.00', '')}€`
}
