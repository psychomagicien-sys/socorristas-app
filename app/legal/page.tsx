import SiteHeader from '@/components/SiteHeader'

export default function LegalPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display mb-8 text-2xl font-bold text-[#064e3b]">Términos de uso</h1>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-[#064e3b]">1. ¿Qué es Socorristas Emocionales?</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Socorristas Emocionales es una plataforma de acompañamiento emocional puntual. Conecta a personas que necesitan apoyo con practicantes certificados O.R.A. por la EIPV (Escuela Internacional de Psicobiología Vivencial).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-[#064e3b]">2. Lo que NO somos</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Los Socorristas Emocionales <strong>no son profesionales sanitarios</strong>, psicólogos ni médicos. El servicio no sustituye ningún tratamiento médico o psicológico. En caso de peligro inmediato para tu vida o la de otros, llama al <strong>112</strong>.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-[#064e3b]">3. El servicio</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Cada sesión tiene un precio fijo de <strong>29€</strong> e incluye una videollamada de acompañamiento emocional. Si ningún Socorrista confirma tu solicitud en 3 minutos, recibirás un reembolso automático completo.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-[#064e3b]">4. Reembolsos</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Si la sesión no se confirma en 3 minutos, el reembolso es automático e íntegro. Los reembolsos aparecen en tu cuenta bancaria en 3 a 5 días hábiles. No se realizan reembolsos una vez iniciada la sesión.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-[#064e3b]">5. Responsabilidad</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Socorristas Emocionales actúa únicamente como intermediario entre el usuario y el practicante. La responsabilidad del acompañamiento recae en el practicante certificado. La plataforma no graba ni almacena el contenido de las sesiones.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-[#064e3b]">6. Menores de edad</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          El servicio está destinado a personas mayores de 18 años. Los menores deben contar con la autorización de un tutor legal.
        </p>
      </section>

      <p className="mt-12 text-xs text-stone-400">Última actualización: junio 2026</p>
      </main>
    </>
  )
}
