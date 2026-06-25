import Stripe from 'stripe'

// Server-side only — never import this in client components
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-05-27.dahlia',
})

// Le prix est défini une seule fois dans types/index.ts — on le ré-exporte
// ici pour ne pas casser les imports existants depuis lib/stripe.
export { SESSION_PRICE_CENTS, PLATFORM_FEE_CENTS } from '@/types'
