import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/layout/Container.jsx'
import { CATALOG } from '@/data/catalog.js'
import { useContact } from '@/context/useContact.js'

export function ProjectsSection() {
  const { openContact } = useContact()

  return (
    <section id="proyectos" className="bg-brand text-[#fcfbf8] py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
        <div className="relative overflow-hidden">
          <img src={CATALOG[6].image} alt="Iluminación aplicada en un interior" loading="lazy" className="aspect-[16/11] w-full object-cover" />
        </div>
        <div className="lg:px-8">
          <p className="eyebrow !text-[#d5b48f] mb-5">Arquitectura e interiorismo</p>
          <h2 className="max-w-[13ch] font-display text-[clamp(38px,5vw,68px)] leading-[0.98] tracking-[-0.04em]">
            Una pieza puede transformar un espacio.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-white/65">
            Selección de piezas, adaptación de acabados y soluciones de iluminación para interiores y proyectos profesionales.
          </p>
          <button
            type="button"
            onClick={() => openContact({ piece: '' })}
            className="mt-8 inline-flex items-center gap-3 border-b border-[#d5b48f] pb-2 text-sm font-medium text-[#d5b48f]"
          >
            Cuéntanos tu proyecto
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  )
}
