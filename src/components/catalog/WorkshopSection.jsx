import { Container } from '@/components/layout/Container.jsx'
import { CATALOG } from '@/data/catalog.js'

export function WorkshopSection() {
  return (
    <section id="taller" className="border-t border-border bg-bg py-20 lg:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(260px,.75fr)_minmax(0,1.25fr)] lg:items-end">
          <div>
            <p className="eyebrow mb-5">Materia y proceso</p>
            <h2 className="max-w-[12ch] font-display text-[clamp(38px,5vw,64px)] leading-[0.98] tracking-[-0.04em]">
              El taller queda en cada detalle.
            </h2>
          </div>
          <p className="max-w-[54ch] text-[15px] leading-relaxed text-ink-2 lg:justify-self-end lg:pb-2">
            Superficies cepilladas, telas tensadas y vidrio soplado convierten una pieza técnica en un objeto cercano.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.45fr_1fr] lg:items-end">
          <figure>
            <img src={CATALOG[3].image} alt="Base de cerámica y pantalla textil" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="mt-3 flex justify-between border-t border-border pt-3 text-xs text-ink-2">
              <span>01 · Cerámica</span><span>Modelado a mano</span>
            </figcaption>
          </figure>
          <figure className="lg:-mt-16">
            <img src={CATALOG[8].image} alt="Pieza artesanal de latón" loading="lazy" className="aspect-[16/11] w-full object-cover" />
            <figcaption className="mt-3 flex justify-between border-t border-border pt-3 text-xs text-ink-2">
              <span>02 · Latón</span><span>Acabados naturales</span>
            </figcaption>
          </figure>
          <figure>
            <img src={CATALOG[2].image} alt="Esferas de vidrio soplado" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="mt-3 flex justify-between border-t border-border pt-3 text-xs text-ink-2">
              <span>03 · Vidrio</span><span>Soplado artesanal</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  )
}
