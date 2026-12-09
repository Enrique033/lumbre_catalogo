import { ArrowDown, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button.jsx'
import { Eyebrow } from '@/components/ui/Eyebrow.jsx'
import { CATALOG } from '@/data/catalog.js'
import { useContact } from '@/context/useContact.js'

export function Hero() {
  const { openContact } = useContact()

  return (
    <section className="relative min-h-[calc(100svh-60px)] lg:min-h-[calc(100svh-60px)] overflow-hidden bg-brand">
      <img
        src={CATALOG[0].image}
        alt="Pieza de iluminación en un ambiente arquitectónico"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(29,29,27,.78)_0%,rgba(29,29,27,.42)_46%,rgba(29,29,27,.08)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-60px)] max-w-[1440px] items-end px-[18px] pb-12 sm:px-7 sm:pb-16 lg:px-10 lg:pb-20">
        <div className="reveal max-w-[760px] text-white" style={{ '--i': 0 }}>
          <Eyebrow className="mb-5 !text-white/80">Iluminación de autor</Eyebrow>
          <h1 className="font-display text-[clamp(48px,8vw,112px)] leading-[0.88] font-normal tracking-[-0.045em]">
            Objetos de luz.
            <br />
            <em className="font-normal text-[#d5b48f]">Piezas con carácter.</em>
          </h1>
          <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-white/78 sm:text-[17px]">
            Formas pensadas para acompañar la arquitectura y materiales que envejecen con dignidad.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button as="a" href="#catalogo" variant="primary" className="!bg-[#fcfbf8] !text-brand hover:!bg-white">
              Explorar colección
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button variant="ghost" className="!border-white/45 !text-white hover:!bg-white/10" onClick={() => openContact({ piece: '' })}>
              Hablar con el estudio
            </Button>
          </div>
        </div>
      </div>

      <a href="#estudio" className="absolute bottom-5 right-5 z-10 hidden items-center gap-2 text-xs tracking-[0.12em] uppercase text-white/75 no-underline sm:flex">
        Descubrir
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  )
}
