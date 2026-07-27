import SiteHeader from '@/components/SiteHeader'

export const metadata = {
  title: 'Menciones Legales | Socorristas Emocionales',
}

export default function MencionesLegalesPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white px-6 py-16 text-stone-600">
        <div className="mx-auto max-w-2xl space-y-10">
          <h1 className="font-display text-3xl font-bold text-[#064e3b]">Menciones Legales</h1>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-[#059669]">Editor del sitio</h2>
            <p>
              <strong className="text-stone-800">Nombre comercial:</strong> Socorristas Emocionales
            </p>
            <p>
              <strong className="text-stone-800">Responsable:</strong> Asociación Escuela de Psicomagia Viva
            </p>
            <p>
              <strong className="text-stone-800">NIF:</strong> G93844223
            </p>
            <p>
              <strong className="text-stone-800">Dirección:</strong> Calle Victoria 76, 29012 Málaga, España
            </p>
            <p>
              <strong className="text-stone-800">Correo electrónico:</strong>{' '}
              <a href="mailto:contact@tusocorrista.com" className="text-[#059669] underline">
                contact@tusocorrista.com
              </a>
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-[#059669]">Alojamiento</h2>
            <p>
              <strong className="text-stone-800">Proveedor:</strong> Vercel Inc.
            </p>
            <p>
              <strong className="text-stone-800">Dirección:</strong> 340 Pine Street, Suite 701, San Francisco, CA 94104, EE. UU.
            </p>
            <p>
              <strong className="text-stone-800">Sitio web:</strong>{' '}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] underline"
              >
                vercel.com
              </a>
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-[#059669]">Actividad</h2>
            <p>
              Socorristas Emocionales es una plataforma de intermediación que conecta a personas que
              buscan acompañamiento emocional puntual con practicantes certificados O.R.A. por la EIPV.
            </p>
            <p>
              Los Socorristas Emocionales <strong className="text-stone-800">no son profesionales sanitarios</strong>. El
              acompañamiento ofrecido no constituye psicoterapia ni tratamiento médico.
            </p>
            <p className="font-semibold text-rose-600">
              En caso de peligro inmediato para tu vida o la de otra persona, llama al 112.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-[#059669]">Propiedad intelectual</h2>
            <p>
              Todos los contenidos de este sitio (textos, logotipos, imágenes) son propiedad exclusiva
              de Socorristas Emocionales. Queda prohibida su reproducción sin autorización previa y por
              escrito.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-[#059669]">Pagos</h2>
            <p>
              Los pagos en línea son gestionados de forma segura por{' '}
              <strong className="text-stone-800">Stripe Payments Europe, Ltd.</strong> Socorristas Emocionales no almacena
              ningún dato bancario.
            </p>
          </section>

          <p className="pt-6 text-sm text-stone-400">Última actualización: julio de 2026</p>
        </div>
      </main>
    </>
  )
}
