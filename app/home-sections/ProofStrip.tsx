import Marquee from '../components/effects/Marquee'

// A slow ticker of real project names right under the hero: instant proof.
export default function ProofStrip({ names }: { names: string[] }) {
  return (
    <section className="w-full bg-primary py-8" aria-label="Recent projects">
      <p className="mb-5 text-center text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
        Recent projects
      </p>
      <Marquee
        items={names.map((name) => (
          <span key={name} className="px-6 text-[22px] font-medium text-fg/70 md:text-[28px]">
            {name}
          </span>
        ))}
      />
    </section>
  )
}
