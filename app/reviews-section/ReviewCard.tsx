import { reviewProps } from './reviewDetails'
import Image from 'next/image'
import { Quote } from 'lucide-react'
import Reveal from '../components/Reveal'
import { monaSans } from '../fonts/monaSans'

type ReviewCardProps = reviewProps & {
  // The large quote that leads the bento grid.
  featured?: boolean
}

const ReviewCard = ({
  name,
  role,
  company,
  profileImg,
  testimonial,
  index,
  featured = false,
}: ReviewCardProps) => {
  return (
    // Reveal animates the wrapper, so the card's own hover lift is not overridden.
    <Reveal delay={(index % 3) * 80} className="h-full">
      <figure
        className={`card-lift flex h-full flex-col rounded-3xl border border-fg/10 bg-secondary ${
          featured ? 'gap-8 p-8 md:p-12' : 'gap-6 p-7 md:p-8'
        }`}
      >
        <Quote size={featured ? 44 : 28} aria-hidden="true" className="shrink-0 text-accent" />

        <blockquote
          className={
            featured
              ? `${monaSans.className} text-[22px] font-medium leading-[1.3] tracking-tight text-fg md:text-[32px]`
              : 'text-[16px] leading-relaxed text-fg md:text-[17px]'
          }
        >
          {testimonial}
        </blockquote>

        <figcaption className="mt-auto flex items-center gap-3 border-t border-fg/10 pt-5">
          <Image
            src={profileImg}
            alt={`${name}, ${role} at ${company}`}
            width={featured ? 112 : 88}
            height={featured ? 112 : 88}
            className={`shrink-0 rounded-full object-cover ${featured ? 'h-14 w-14' : 'h-11 w-11'}`}
          />
          <div className="flex min-w-0 flex-col gap-0.5">
            <h3 className={`font-semibold leading-tight text-fg ${featured ? 'text-[18px]' : 'text-[16px]'}`}>
              {name}
            </h3>
            <p className="text-[14px] leading-snug text-muted">
              {role} @ {company}
            </p>
          </div>
        </figcaption>
      </figure>
    </Reveal>
  )
}

export default ReviewCard
