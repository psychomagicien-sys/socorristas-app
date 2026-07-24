import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Lora, Raleway } from 'next/font/google'
import GoogleButton from '@/components/GoogleButton'
import { SESSION_PRICE_CENTS, formatPriceEUR } from '@/types'

const lora = Lora({ subsets: ['latin'], weight: ['500', '600', '700'] })
const raleway = Raleway({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })

export const metadata: Metadata = {
  title: 'Socorristas Emocionales — Ayuda emocional inmediata por vídeo',
  description:
    'Conéctate en minutos con un Socorrista Emocional certificado en el método O.R.A. Sesiones de vídeo de 20 minutos para atravesar momentos difíciles. Sin esperas, sin compromiso.',
}

const PRICE = formatPriceEUR(SESSION_PRICE_CENTS)

// Sistema de diseño "Salud y calma": verde esmeralda #059669 · verde profundo #064e3b
// verde bienestar suave · fondos menta muy pálidos. Ilustraciones SVG propias (sin assets externos).

/* ── Iconos (SVG en línea, estilo Heroicons) ── */
function IconUsers({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 20h5v-1a4 4 0 0 0-3-3.87M9 20H4v-1a4 4 0 0 1 3-3.87m8-4.13a3 3 0 1 0-6 0 3 3 0 0 0 6 0Zm4-3a2.5 2.5 0 1 0-3.5 2.3M5 9.87A2.5 2.5 0 1 1 8.5 7.6" />
    </svg>
  )
}
function IconVideo({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="6" width="14" height="12" rx="2.5" />
      <path d="m16 10 6-3v10l-6-3" />
    </svg>
  )
}
function IconHeart({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20s-7-4.35-9.5-8.5C1 8.5 2.5 5.5 5.5 5.5c1.9 0 3.1 1 2.9 1 .2 0 1-2 3.6-2s4 3 3 5.5C18.5 15.35 12 20 12 20Z" />
    </svg>
  )
}
function IconShield({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
function IconLock({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="10" width="16" height="10" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  )
}
function IconRefund({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4" />
    </svg>
  )
}
function IconCheck({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.1 3.1 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
    </svg>
  )
}

export default function Home() {
  return (
    <main className={`${raleway.className} flex-1 bg-white text-stone-600`}>
      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-[#e3f2ea] bg-white/85 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Socorristas Emocionales"
            width={40}
            height={40}
            className="rounded-full ring-1 ring-[#d5efe3]"
            priority
          />
          <span className="text-sm font-semibold tracking-wide text-[#064e3b]">
            Socorristas Emocionales
          </span>
        </div>
        <Link
          href="/login"
          className="text-sm font-semibold text-[#059669] transition-colors hover:text-[#047857]"
        >
          Iniciar sesión
        </Link>
      </nav>

      {/* ── HERO (tarjeta enfocada) ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f0fdf9] via-[#e8f9f0] to-[#ddf5ea] px-4 py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% -10%, rgba(5,150,105,0.16) 0%, transparent 60%)',
          }}
        />
        <div className="relative mx-auto max-w-md">
          <div className="rounded-3xl border border-[#dcf0e6] bg-white/95 p-8 text-center shadow-[0_16px_60px_rgba(5,150,105,0.15)] backdrop-blur sm:p-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#a7f3d0] bg-[#d1fae5] px-4 py-1 text-[11px] font-semibold uppercase tracking-[2px] text-[#047857]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              Certificado EIPV
            </div>
            <h1
              className={`${lora.className} mb-3 text-3xl font-bold leading-tight text-[#064e3b] sm:text-4xl`}
            >
              No estás solo/a.
              <br />
              Hay alguien para escucharte,{' '}
              <span className="text-[#059669]">ahora</span>.
            </h1>
            <p className="mb-8 leading-relaxed text-stone-600">
              Conéctate por vídeo, en minutos, con una persona certificada.
              20 minutos para recuperar la calma.
            </p>

            {/* Dos acciones claras */}
            <div className="flex flex-col gap-3">
              <Link
                href="/socorristas?mode=ahora"
                className="inline-flex items-center justify-center rounded-full bg-[#059669] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
              >
                Necesito ayuda ahora
              </Link>
              <Link
                href="/socorristas?mode=reservar"
                className="inline-flex items-center justify-center rounded-full border border-[#a7f3d0] bg-white px-8 py-3.5 text-base font-bold text-[#047857] transition-all hover:-translate-y-0.5 hover:border-[#059669]"
              >
                Reservar una cita
              </Link>
            </div>

            {/* Separador */}
            <div className="my-5 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-stone-400">
              <span className="h-px flex-1 bg-stone-200" />
              o
              <span className="h-px flex-1 bg-stone-200" />
            </div>

            <GoogleButton label="Registrarse con Google" redirectPath="/dashboard" />

            {/* Confianza */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-[#eef7f2] pt-6 text-xs font-medium text-[#047857]">
              <span className="inline-flex items-center gap-1.5">
                <IconShield className="h-4 w-4" /> Certificado EIPV
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconLock className="h-4 w-4" /> Nada se graba
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconRefund className="h-4 w-4" /> Reembolso
              </span>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-stone-400">
              Los Socorristas no son profesionales sanitarios. En caso de peligro
              inmediato, llama al <strong className="text-stone-600">112</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ── QUÉ ES ── */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-last lg:order-first">
            <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl shadow-xl shadow-emerald-900/10 ring-1 ring-[#d5efe3]">
              <Image
                src="/hero-canva.png"
                alt="Una persona en un momento de calma durante una sesión de acompañamiento por vídeo"
                width={1587}
                height={2245}
                className="h-auto w-full"
              />
            </div>
          </div>
          <div className="text-center lg:text-left">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[3px] text-[#059669]">
              El servicio
            </p>
            <h2
              className={`${lora.className} mb-5 text-3xl font-bold text-[#064e3b] sm:text-4xl`}
            >
              ¿Qué es Socorristas Emocionales?
            </h2>
            <p className="leading-relaxed text-stone-600">
              A veces no necesitas una terapia — necesitas a{' '}
              <strong className="text-stone-800">alguien, ahora</strong>: después
              de una noticia difícil, en plena ola de ansiedad, tras una discusión,
              o simplemente cuando todo pesa demasiado. Nuestros Socorristas son
              practicantes certificados por el{' '}
              <strong className="text-stone-800">Instituto EIPV</strong> en el
              método <strong className="text-stone-800">O.R.A.</strong>,
              entrenados para acompañarte a atravesar ese momento — con presencia,
              sin juicios y con una metodología que funciona.
            </p>
          </div>
        </div>
      </section>

      {/* ── CÓMO FUNCIONA ── */}
      <section className="bg-[#f1faf5] px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[3px] text-[#059669]">
            Paso a paso
          </p>
          <h2
            className={`${lora.className} mb-12 text-center text-3xl font-bold text-[#064e3b] sm:text-4xl`}
          >
            ¿Cómo funciona?
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                n: '1',
                Icon: IconUsers,
                title: 'Elige a tu Socorrista',
                text: 'Crea tu cuenta en un minuto y elige entre los Socorristas disponibles ahora mismo — o reserva un horario que te venga bien.',
              },
              {
                n: '2',
                Icon: IconVideo,
                title: 'Conéctate en vídeo',
                text: 'En pocos minutos estás en una videollamada privada y segura. Sin desplazamientos, desde donde estés. Nada se graba.',
              },
              {
                n: '3',
                Icon: IconHeart,
                title: 'Recupera tu calma',
                text: 'Durante 20 minutos, tu Socorrista te acompaña con el método O.R.A. para que la emoción pueda completar su ciclo natural.',
              },
            ].map((step) => (
              <div
                key={step.n}
                className="rounded-2xl border border-[#dcf0e6] bg-white p-7 shadow-[0_2px_16px_rgba(5,150,105,0.05)] transition-all hover:-translate-y-1 hover:border-[#a7f3d0] hover:shadow-[0_10px_30px_rgba(5,150,105,0.12)]"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d1fae5] text-[#059669]">
                  <step.Icon className="h-7 w-7" />
                </div>
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#10b981]">
                  Paso {step.n}
                </div>
                <h3 className="mb-2 font-bold text-[#064e3b]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-stone-500">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MÉTODO ORA ── */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[3px] text-[#059669]">
            El método
          </p>
          <h2
            className={`${lora.className} mb-4 text-3xl font-bold text-[#064e3b] sm:text-4xl`}
          >
            El método O.R.A. en 3 pasos
          </h2>
          <p className="mb-12 max-w-xl text-stone-600">
            Una metodología única, basada en la capacidad natural del cuerpo
            para regular sus emociones.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                letter: 'O',
                title: 'OBSERVAR',
                text: 'Salir de la historia mental y llevar la atención a lo que sientes en el cuerpo, aquí y ahora, sin juzgar ni analizar.',
              },
              {
                letter: 'R',
                title: 'RECONOCER',
                text: 'Entrar en contacto con la sensación, sin huir de ella. Dejar que el sistema nervioso procese lo que quedó bloqueado.',
              },
              {
                letter: 'A',
                title: 'ACEPTAR',
                text: 'No interferir. Confiar en el proceso natural de regulación. El alivio llega en minutos, sin técnicas forzadas.',
              },
            ].map((card) => (
              <div
                key={card.letter}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#059669] to-[#064e3b] p-8 text-white shadow-lg shadow-emerald-900/15"
              >
                <div
                  className={`${lora.className} mb-3 text-6xl font-bold leading-none text-[#a7f3d0]`}
                >
                  {card.letter}
                </div>
                <h3 className="mb-3 text-lg font-bold tracking-wide">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CUÁNDO PUEDE AYUDARTE ── */}
      <section className="bg-[#f1faf5] px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[3px] text-[#059669]">
            Momentos difíciles
          </p>
          <h2
            className={`${lora.className} mb-12 text-center text-3xl font-bold text-[#064e3b] sm:text-4xl`}
          >
            ¿Cuándo puede ayudarte?
          </h2>
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {[
              'Ansiedad o angustia',
              'Sobrecarga y estrés',
              'Una noticia difícil',
              'Un conflicto o ruptura',
              'Soledad',
              'Bloqueo emocional',
              'Noches difíciles',
              'Duelo',
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-[#cfeddd] bg-white px-4 py-2 text-sm text-stone-600 shadow-sm"
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                {item}
              </span>
            ))}
          </div>

          <div className="rounded-2xl border border-[#f5d9d9] border-l-[4px] border-l-[#e11d48] bg-white p-6 shadow-sm">
            <h3 className="mb-2 font-bold text-[#064e3b]">
              Lo que Socorristas Emocionales NO es
            </h3>
            <p className="text-sm leading-relaxed text-stone-500">
              No es psicoterapia ni tratamiento médico, y no los sustituye. Los
              Socorristas están formados para orientarte hacia profesionales de
              la salud cuando es necesario. Si estás en peligro inmediato o
              tienes pensamientos de hacerte daño, llama al{' '}
              <strong className="text-[#e11d48]">112</strong> o al{' '}
              <strong className="text-[#e11d48]">024</strong> (línea de atención
              a la conducta suicida, España).
            </p>
          </div>
        </div>
      </section>

      {/* ── PRECIO ── */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-lg text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[3px] text-[#059669]">
            Inversión
          </p>
          <h2
            className={`${lora.className} mb-10 text-3xl font-bold text-[#064e3b] sm:text-4xl`}
          >
            Un precio simple
          </h2>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#065f46] to-[#053d2f] p-10 text-left shadow-xl shadow-emerald-900/20">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(110,231,183,0.18) 0%, transparent 60%)',
              }}
            />
            <div className="relative">
              <div className="mb-8 text-center">
                <div className="mb-6 inline-block rounded-full bg-[#6ee7b7] px-5 py-1.5 text-[11px] font-bold uppercase tracking-[2px] text-[#064e3b]">
                  Sesión única
                </div>
                <p
                  className={`${lora.className} mb-2 text-6xl font-bold leading-none text-white`}
                >
                  {PRICE}
                </p>
                <p className="text-sm text-white/50">
                  20 minutos · sin suscripción · sin compromiso
                </p>
              </div>
              <ul className="mb-8 space-y-0">
                {[
                  'Socorrista certificado O.R.A. por la EIPV',
                  'Videollamada privada y segura — nada se graba',
                  'Reembolso automático si ningún Socorrista confirma',
                  'Solo pagas cuando reservas una sesión',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-white/[0.08] py-2.5 text-sm text-white/80 last:border-0"
                  >
                    <IconCheck className="h-5 w-5 shrink-0 text-[#6ee7b7]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block rounded-full bg-white py-4 text-center font-bold text-[#065f46] transition-all hover:-translate-y-0.5 hover:bg-[#f0fdf9]"
              >
                Crear mi cuenta gratis →
              </Link>
              <p className="mt-4 text-center text-xs text-white/45">
                Pago seguro · Acceso inmediato
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="bg-[#f1faf5] px-6 py-20 text-center">
        <div className="mx-auto max-w-xl">
          <h2
            className={`${lora.className} mb-4 text-3xl font-bold text-[#064e3b] sm:text-4xl`}
          >
            Hoy no tienes que poder con todo
          </h2>
          <p className="mb-10 text-stone-600">
            Crea tu cuenta en un minuto. La próxima vez que lo necesites, habrá
            alguien a unos clics de ti.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-full bg-[#059669] px-10 py-4 font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
            >
              Crear mi cuenta gratis
            </Link>
            <Link
              href="/socorristas"
              className="inline-flex items-center justify-center rounded-full border border-[#a7f3d0] bg-white px-10 py-4 font-semibold text-[#047857] transition-colors hover:border-[#059669]"
            >
              Conocer a los Socorristas
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#053d2f] px-6 py-10 text-center text-sm text-white/55">
        <p className="mb-3">
          ¿Tienes vocación de ayuda?{' '}
          <a
            href="https://formation.tusocorrista.com"
            className="font-semibold text-[#6ee7b7] transition-colors hover:text-white"
          >
            Fórmate como Socorrista →
          </a>
        </p>
        <p className="mb-3">
          <Link href="/menciones-legales" className="underline hover:text-white">
            Aviso legal
          </Link>
          {' · '}
          <Link href="/privacidad" className="underline hover:text-white">
            Política de privacidad
          </Link>
        </p>
        <p className="text-xs text-white/35">
          © 2026 Socorristas Emocionales · Instituto EIPV · tusocorrista.com
          <br />
          En caso de peligro inmediato, llama al 112.
        </p>
      </footer>
    </main>
  )
}
