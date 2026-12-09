import { Container } from '@/components/layout/Container.jsx'
import { CATALOG } from '@/data/catalog.js'

export function BrandIntroduction() {
  return (
    <section id="estudio" className="bg-surface-2 py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(360px,1.2fr)] lg:items-end">
        <div className="lg:pb-8">
          <p className="eyebrow mb-5">La luz como objeto</p>
          <h2 className="max-w-[12ch] font-display text-[clamp(38px,5vw,72px)] leading-[0.98] tracking-[-0.04em]">
            Una pieza para habitar la luz.
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-ink-2 lg:text-[17px]">
            LUMBRE desarrolla iluminación donde el material, la proporción y la atmósfera tienen el mismo peso.
            Latón, lino, vidrio, cerámica y texturas naturales forman una colección pensada para espacios cotidianos.
          </p>
        </div>

        <figure className="relative overflow-hidden">
          <img
            src={CATALOG[2].image}
            alt="Detalle de una pieza de vidrio soplado"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover sm:aspect-[16/11] lg:aspect-[5/4]"
          />
          <figcaption className="absolute bottom-0 left-0 max-w-[290px] bg-[#fcfbf8] px-5 py-4 text-xs leading-relaxed text-ink-2">
            Vidrio soplado, latón cepillado y acabados que cobran presencia con el uso.
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
